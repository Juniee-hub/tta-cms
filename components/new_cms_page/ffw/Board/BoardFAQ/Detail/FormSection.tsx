'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import TextArea from '@/components/ui/new-cms/Textarea';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FilePicker from '@/components/new_cms/common/FilePicker';

interface Props {
    children: React.ReactNode;
}

const FormSection = ({ children }: Props) => {
    const [radioItems, setRadioItems] = useState({
        isVisible: '',
        isHeaderFixed: '',
    });
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="표출 여부" isRequired>
                <RadioBox name="isVisible" datas={['표출', '미표출']} checkedValue={radioItems.isVisible} onChange={(e) => setRadioItems({ ...radioItems, isVisible: e.target.value })} />
            </FormField>

            <FormField label="상단 고정" isRequired>
                <RadioBox name="isHeaderFixed" datas={['고정', '미고정']} checkedValue={radioItems.isHeaderFixed} onChange={(e) => setRadioItems({ ...radioItems, isHeaderFixed: e.target.value })} />
            </FormField>

            <FormField label="Q 질문" isRequired>
                <TextArea name="content_question" placeholder="" />
            </FormField>

            <FormField label="A 답변" isRequired>
                <TextArea name="content_answer" placeholder="웹 에디터 영역" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
