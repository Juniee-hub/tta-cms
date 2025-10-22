'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children }: Props) => {
    const [useYn, setUseYn] = useState('사용');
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

    useEffect(() => {
        if (!data) return;
        if (data.isUse === 'Y') setUseYn('사용');
        if (data.isUse === 'N') setUseYn('미사용');
    }, [data]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const title = formData.get('title');
        const use_yn = formData.get('use_yn');
        const fd = new FormData();
        //@ts-ignore
        fd.append('cdNm', title);
        if (!!id) {
            fd.append('cd', id);
        }
        fd.append('isUse', use_yn === '사용' ? 'Y' : 'N');

        // const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/termStatusCreate`;
        const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/${data?.cd ? 'userCodeUpdate' : 'userCodeCreate'}`;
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
                    await queryClient.invalidateQueries({ queryKey: ['useCategoryCode'] });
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
            <FormField label="코드명" isRequired>
                <Input name="title" placeholder="코드명 입력란입니다." className="w-[520px]" defaultValue={data?.cdNm} />
            </FormField>

            <FormField label="사용여부">
                <RadioBox name="use_yn" datas={['사용', '미사용']} checkedValue={useYn} onChange={(e) => setUseYn(e.target.value)} />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
