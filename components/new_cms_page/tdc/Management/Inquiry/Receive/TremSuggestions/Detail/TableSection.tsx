'use client';
import LoadingDialog from '@/components/common/form/Loading';
import FilePicker from '@/components/new_cms/common/FilePicker';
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
            <FormField label="이름" isFullWidth={false}>
                {data.name}
            </FormField>
            <FormField label="이메일" isFullWidth={false}>
                {data.email}
            </FormField>

            <FormField label="소속" isFullWidth={false}>
                {data.organization}
            </FormField>
            <FormField label="분야" isFullWidth={false}>
                작성된 분야명이 노출됩니다.
            </FormField>

            <FormField label="대표 표제어">작성된 대표 표제어명이 노출됩니다.</FormField>

            <FormField label="한글 표제어" isRequired>
                작성된 한글 표제어명이 노출됩니다.
            </FormField>

            <FormField label="한문 표제어">작성된 한문 표제어명이 노출됩니다.</FormField>

            <FormField label="영문 표제어" isRequired>
                작성된 영문 표제어명이 노출됩니다.
            </FormField>

            <FormField label="약어">작성된 약어명이 노출됩니다.</FormField>

            <FormField label="제목">{data.title}</FormField>

            <FormField label="정의 / 해설">작성된 정의 / 해설이 노출됩니다.</FormField>

            <FormField label="비고">{data.content}</FormField>

            <FormField label="파일첨부">
                <FilePicker name="file" isDisabled selectedFiles={[]} />
            </FormField>
        </DetailTableLayout>
    );
};

export default TableSection;
