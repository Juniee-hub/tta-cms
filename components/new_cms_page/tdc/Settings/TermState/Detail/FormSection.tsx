'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children }: Props) => {
    const [useYn, setUseYn] = useState('');
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const { id } = useParams<{ id?: string }>();

    // 캐시 스냅샷 읽기 (없으면 undefined)
    const allData = queryClient.getQueriesData({ queryKey: ['termState'] });
    const selectedData = useMemo(() => {
        if (!id) return { cdNm: '', isUse: '' };
        if (!allData) return { cdNm: '', isUse: '' };
        //@ts-ignore
        return allData[0][1]?.items.find((item: any) => item.cd === Number(id));
    }, [allData, id]);

    useEffect(() => {
        if (!selectedData) return;
        if (selectedData.isUse === 'Y') setUseYn('사용');
        if (selectedData.isUse === 'N') setUseYn('미사용');
    }, [selectedData]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const title = formData.get('title');
        const use_yn = formData.get('use_yn');
        const fd = new FormData();
        //@ts-ignore
        fd.append('cdNm', title);
        fd.append('isUse', use_yn === '사용' ? 'Y' : 'N');

        const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/termStatusCreate`;
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });
        try {
            await axios.post(apiUrl, fd);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: async () => {
                    await queryClient.invalidateQueries({ queryKey: ['termState'] });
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
                <Input name="title" placeholder="코드명 입력란입니다." className="w-[520px]" value={selectedData.cdNm} />
            </FormField>

            <FormField label="사용여부">
                <RadioBox name="use_yn" datas={['사용', '미사용']} checkedValue={useYn} onChange={(e) => setUseYn(e.target.value)} />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
