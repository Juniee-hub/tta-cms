'use client';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useParams, useRouter } from 'next/navigation';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const { id } = useParams<{ id?: string }>();
    const router = useRouter();
    const { data } = useQuery({
        queryKey: ['termState', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/common/codeDetailes`, {
                params: {
                    cd: id,
                },
            });
            return data.result;
        },
        enabled: !!id,
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const title = formData.get('title');

        const fd = new FormData();
        //@ts-ignore
        fd.append('cdNm', title);
        if (!!id) {
            fd.append('cds', id);
        }
        const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/${data?.cd ? 'categoryUpdate' : 'categoryCreate'}`;
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });
        try {
            await axios.post(apiUrl, fd, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['categoryCode'] });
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

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            {contextHolder}
            <FormField label="카테고리명" isRequired>
                <Input name="title" placeholder="카테고리명 입력란입니다." className="w-[520px]" defaultValue={data?.cdNm} />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
