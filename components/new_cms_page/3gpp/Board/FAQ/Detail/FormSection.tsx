'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const radioItems = {
    VISIBLE: {
        title: '노출 여부',
        data: ['노출', '미노출'],
    },
};

const dropdownItems = {
    TYPE: {
        title: '유형',
        data: ['기본'],
    },
};

const FormSection = ({ children, state }: Props) => {
    const isUpdate = state === 'update';
    const [visible, setVisible] = useState<string>('');
    const [type, setType] = useState<string>('선택');

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label={radioItems.VISIBLE.title}>
                <RadioBox datas={radioItems.VISIBLE.data} name="visible" checkedValue={visible} onChange={(e) => setVisible(e.target.value)} />
            </FormField>

            <FormField label={dropdownItems.TYPE.title}>
                <Dropdown label={type} items={dropdownItems.TYPE.data} currentValue={type} onChangeValue={(value) => setType(value)} width="w-[520px]" />
            </FormField>

            <FormField label="질문(제목)">
                <Input name="title" placeholder="질문 제목을 입력해주세요." />
            </FormField>

            <FormField label="내용">
                <Textarea name="description" placeholder="웹 에디터 영역" className="w-[520px]" />
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Input name="registerDate" placeholder="YYYY-MM-DD HH:MM:SS" disabled />
                    </FormField>

                    <FormField label="수정일">
                        <Input name="updatedDate" placeholder="YYYY-MM-DD HH:MM:SS" disabled />
                    </FormField>
                </>
            )}
            {children}
        </form>
    );
};

export default FormSection;
