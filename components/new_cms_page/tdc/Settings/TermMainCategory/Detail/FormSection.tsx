'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import RadioBox from '@/components/new_cms/common/RadioBox';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children }: Props) => {
    const [useYn, setUseYn] = useState('');
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="코드명" isRequired>
                <Input name="title" placeholder="코드명 입력란입니다." className="w-[520px]" />
            </FormField>

            <FormField label="사용여부">
                <RadioBox name="use_yn" datas={['사용', '미사용']} checkedValue={useYn} onChange={(e) => setUseYn(e.target.value)} />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
