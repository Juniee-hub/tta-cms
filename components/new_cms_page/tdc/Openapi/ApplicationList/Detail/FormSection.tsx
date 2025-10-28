import LoadingDialog from '@/components/common/form/Loading';
import FilePicker from '@/components/new_cms/common/FilePicker';
import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
// import Textarea from '@/components/new_cms/common/form/Textarea';
import DetailTableLayout from '@/components/new_cms/common/table/DetailTableLayout';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Input, message } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

const mockData = {
    state: '대기',
    name: '작성된 이름이 노출됩니다.',
    user_id: '작성된 아이디명이 노출됩니다.',
    email: '작성된 이메일이 노출됩니다.',
    usage: '작성된 활용 용도 내용이 노출됩니다.',
    purpose: '작성된 활용 목적 내용이 노출됩니다.',
    target: '작성된 적용 대상 내용이 노출됩니다.',
    apply_date: '작성된 적용 시기 내용이 노출됩니다.',
    server_ip: '000.000.00',
};

type RowType = {
    label: string;
    height?: string;
};

const rows: Record<keyof typeof mockData, RowType> = {
    state: { label: '신청 상태' },
    name: { label: '이름' },
    user_id: { label: '아이디' },
    email: { label: '이메일' },
    usage: { label: '활용 용도' },
    purpose: { label: '활용 목적' },
    target: { label: '적용 대상' },
    apply_date: { label: '적용 시기' },
    server_ip: { label: '서버 IP' },
};

const PlanSubField = ({ title, description, hasBorder = false }: { title: string; description: string; hasBorder?: boolean }) => {
    return (
        <FormSubField hasBorder={hasBorder}>
            <h3 className="h-11 w-[350px] content-center bg-[#F4F5F6] p-[10px_24px] font-semibold text-[#052561]">{title}</h3>
            <p>{description}</p>
        </FormSubField>
    );
};
type FormValues = {
    rejectionMessage: string;
};
const FormSection = ({ currentState, children }: { currentState: string; children: React.ReactNode }) => {
    const { id } = useParams<{ id?: string }>();
    const router = useRouter();
    const [messageApi, contextHolder] = message.useMessage();
    const [status, setStatus] = useState();
    // RHF
    const {
        handleSubmit,
        control,
        reset,
        formState: { isSubmitting },
    } = useForm<FormValues>({
        defaultValues: {
            rejectionMessage: '',
        },
    });

    // 상세 조회(수정 모드일 때만)
    const { data, isLoading } = useQuery({
        queryKey: ['openApiDetail', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/openApi/applicationDetails`, { params: { appId: id } });
            return data?.result;
        },
        enabled: !!id,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        select: (d) => d,
    });

    useEffect(() => {
        if (!data) return;
        reset({
            rejectionMessage: data.rejectionMessage,
        });
        setStatus(data.statusNm);
    }, [data, reset]);

    const onSubmit = async (values: FormValues) => {
        const submitData = {
            appId: id,
            rejectionMessage: values.rejectionMessage ?? '반려처리',
        };
        try {
            messageApi.open({ type: 'loading', content: '등록 중입니다…', duration: 0 });
            if (status === '반려') {
                await axios.post(`${process.env.NEXT_PUBLIC_TDC_API_URL}/openApi/applicationReject`, submitData);
            } else if (status === '승인') {
                await axios.post(`${process.env.NEXT_PUBLIC_TDC_API_URL}/openApi/applicationApprove`, submitData);
            }

            message.success('등록이 완료되었습니다.');
        } catch (err: any) {
            message.error(err?.response?.data?.message ?? '등록에 실패했습니다.');
        }
    };

    if (isLoading || !data) return <LoadingDialog isLoading={true} />;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-4" autoComplete="off" noValidate>
            <DetailTableLayout>
                <FormField label="신청 상태">{data?.statusNm}</FormField>
                <FormField label="기관 / 업체명">{data?.orgName}</FormField>
                <FormField label="사업장 주소">{data?.businessAddr}</FormField>
                <FormField label="설립일">{data?.establishedDt}</FormField>
                <FormField label="홈페이지 주소">{data?.websiteUrl}</FormField>
                <FormField label="업종 / 형태">{data?.bizType}</FormField>
                <FormField label="활용 용도">{data?.usageKind}</FormField>
                <FormField label="활용 목적">{data?.usagePurpose}</FormField>
                <FormField label="활용 계획" isRequired>
                    <div className="flex w-full flex-col gap-2">
                        <PlanSubField title="사업명 (또는 서비스/제품명)" description={data?.planServiceName} hasBorder />
                        <PlanSubField title="사업 (또는 서비스/제품) 설명" description={data?.planServiceDesc} hasBorder />
                        <PlanSubField title="용어사전 컨텐츠 활용 내용" description={data?.planDictUsage} hasBorder />
                        <PlanSubField title="사업 시작일, 서비스(제품) 개발이나 출시 일정 등" description={data?.planStartDt} />
                    </div>
                </FormField>
                <FormField label="신청자(성명 / 직위)">{data?.applicantName}</FormField>
                <FormField label="부서명">{data?.deptName}</FormField>
                <FormField label="전화(핸드폰)">{data?.telNo}</FormField>
                <FormField label="서버IP정보" isRequired>
                    <div className="flex w-full flex-col gap-2 *:h-16">
                        {data?.ipAddresses.map((ip, index) => (
                            <FormSubField key={`${ip}_${index}`} hasBorder={index !== data?.ipAddresses.length - 1}>
                                {ip.ipAddr}
                            </FormSubField>
                        ))}
                    </div>
                </FormField>
                <FormField label="붙임파일">
                    <FilePicker name="file" hasPickerButton={false} selectedFiles={[]} />
                </FormField>
                {currentState === '반려' && (
                    <FormField label="반려 사유">
                        <Controller name={'rejectionMessage'} control={control} render={({ field }) => <Input.TextArea {...field} style={{ height: '13rem' }} />} />
                    </FormField>
                )}
            </DetailTableLayout>
            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      handleStatus: setStatus, // 여기서 props 주입
                  })
                : children}
        </form>
    );
};

export default FormSection;
