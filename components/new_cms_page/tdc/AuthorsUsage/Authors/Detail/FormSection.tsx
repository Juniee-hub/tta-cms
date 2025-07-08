'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { TERM } from '@/lib/data/tdc/dropdown';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children }: Props) => {
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="이름" isRequired>
                <Input name="name" placeholder="이름 입력란입니다." className="w-[520px]" />
            </FormField>

            <FormField label="소속" isRequired>
                <Input name="title" placeholder="코드명 입력란입니다." className="w-[520px]" />
            </FormField>

            <FormField label="이메일">
                <Input name="email" placeholder="이메일 입력란입니다." className="w-[520px]" />
            </FormField>

            <FormField label="전화번호">
                <Input name="phone" placeholder="전화번호 입력란입니다." className="w-[520px]" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
