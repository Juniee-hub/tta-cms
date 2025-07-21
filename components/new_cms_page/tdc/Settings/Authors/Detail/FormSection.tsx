'use client';

import { useState } from 'react';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { TERM } from '@/lib/data/tdc/dropdown';

interface Props {
    children: React.ReactNode;
}

const FormSection = ({ children }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        field: '선택',
    });
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="분야">
                <Dropdown
                    width="w-[520px]"
                    label={dropdownItems.field}
                    items={TERM.SUB_CATEGORY.제안용어.slice(1)}
                    currentValue={dropdownItems.field}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, field: value })}
                />
            </FormField>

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
