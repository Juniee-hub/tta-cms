'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import DetailTableLayout from '@/components/new_cms/common/table/DetailTableLayout';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useParams, useRouter } from 'next/navigation';

//TODO: 각 필드 데이터 전달
const TableSection = () => {
    const queryClient = useQueryClient();
    const { id } = useParams<{ id?: string }>();
    const router = useRouter();
    const [messageApi, contextHolder] = message.useMessage();
    // 상세 조회
    const { data, isLoading } = useQuery({
        queryKey: ['inquiryTemplateDetail', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/inquiry/receivedDetails`, { params: { inquiryId: id } });
            return data.result;
        },
        select: (d) => d,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: !!id,
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <DetailTableLayout>
            <FormField label="제목">{data.title}</FormField>
            <FormField label="이름">{data.name}</FormField>
            <FormField label="이메일">{data.email}</FormField>
            <FormField label="소속">{data.organization}</FormField>
            <FormField label="전화번호">{data.phone}</FormField>
            <FormField label="문의 내용" className="min-h-48">
                {data.content}
            </FormField>
            <FormField label="수정문의 용어">작성된 수정문의 용어 내용이 노출됩니다.</FormField>
        </DetailTableLayout>
    );
};

export default TableSection;
