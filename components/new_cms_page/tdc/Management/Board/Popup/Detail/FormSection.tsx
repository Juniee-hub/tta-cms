'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';
import NoticePreviewModalContent from './PopupPreviewModalContent';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children, state }: Props) => {
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const isUpdate = state === 'update';
    const today = new Date().toISOString().split('T')[0];

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="제목" isRequired>
                <Input name="title" placeholder="제목을 입력해주세요." className="w-[520px]" />
            </FormField>

            <FormField label="내용">
                <Textarea name="description" placeholder="웹 에디터 영역" />
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="작성자">
                        <p className="place-content-center">홍길동</p>
                    </FormField>
                    <FormField label="등록일">
                        <p className="place-content-center">{today}</p>
                    </FormField>
                </>
            )}
            {children}
            <NoticePreviewModalContent isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        </form>
    );
};

export default FormSection;
