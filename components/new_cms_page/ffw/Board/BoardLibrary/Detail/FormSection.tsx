'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import TextArea from '@/components/ui/new-cms/Textarea';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FilePicker from '@/components/new_cms/common/FilePicker';
import { IS_VISIBLE, IS_HEADER_FIXED } from '@/lib/data/common/dropdown';

interface Props {
    children: React.ReactNode;
    state: string;
}

const FormSection = ({ children, state }: Props) => {
    const isUpdate = state === 'update';
    const [radioItems, setRadioItems] = useState({
        isVisible: '',
        isHeaderFixed: '',
    });
    const today = new Date().toISOString().split('T')[0];
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            {isUpdate && (
                <>
                    <FormField label="작성자">
                        <p className="place-content-center">홍길동</p>
                    </FormField>
                </>
            )}
            <FormField label="등록일">
                <p className="place-content-center">{today}</p>
            </FormField>

            <FormField label="제목" isRequired>
                <Input name="title" placeholder="제목 입력란입니다." />
            </FormField>

            <FormField label="표출 여부" isRequired>
                <RadioBox name="isVisible" datas={IS_VISIBLE} checkedValue={radioItems.isVisible} onChange={(e) => setRadioItems({ ...radioItems, isVisible: e.target.value })} />
            </FormField>

            <FormField label="상단 고정" isRequired>
                <RadioBox name="isHeaderFixed" datas={IS_HEADER_FIXED} checkedValue={radioItems.isHeaderFixed} onChange={(e) => setRadioItems({ ...radioItems, isHeaderFixed: e.target.value })} />
            </FormField>

            <FormField label="내용" isRequired>
                <TextArea name="content" placeholder="웹 에디터 영역 노출" />
            </FormField>

            <FormField label="첨부파일">
                <FilePicker name="files" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
