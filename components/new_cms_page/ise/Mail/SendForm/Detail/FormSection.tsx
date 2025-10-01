'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { MAIL } from '@/lib/data/ise/dropdown';

const FormSection = () => {
    const [typeDropdownItems, setTypeDropdownItems] = useState('선택');
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요 ( dropdown 값 전달 필요 )
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="제목" isRequired>
                    <Input name="title" placeholder="제목 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="구분" isRequired>
                    <Dropdown label={typeDropdownItems} width="w-[520px]" items={MAIL.FORM.DETAIL_TYPE} currentValue={typeDropdownItems} onChangeValue={(value) => setTypeDropdownItems(value)} />
                </FormField>
                <FormField label="내용" isRequired>
                    <Textarea name="content" placeholder="웹 에디터 영역 노출" />
                </FormField>
            </section>
        </form>
    );
};

export default FormSection;
