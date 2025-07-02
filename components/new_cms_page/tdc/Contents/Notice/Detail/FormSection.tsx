'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import FormFile from '@/components/new_cms/common/form/FormFile';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';
import NoticePreviewModalContent from './NoticePreviewModalContent';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children, state }: Props) => {
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const isUpdate = state === 'update';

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
                <div className="flex w-full flex-col gap-[10px]">
                    <Textarea name="description" placeholder="웹 에디터 영역" />
                    <Button width="w-[120px]" variant="blue" fontWeight="bold" onClick={() => setIsPreviewOpen(true)} className="self-end">
                        미리보기
                    </Button>
                </div>
            </FormField>

            <FormField label="첨부파일">
                <FormFile name="file" hasDiscription={false} />
            </FormField>

            {isUpdate && (
                <section className="mt-5 flex w-full flex-col border-t border-[#052561]">
                    <div className="flex items-center border-b border-[#CDD1D0] *:pl-6">
                        <h3 className="h-16 w-[210px] content-center bg-[#ECF2FE] font-semibold">작성자명</h3>
                        <p className="flex flex-1">홍길동</p>
                    </div>
                    <div className="flex items-center border-b border-[#CDD1D0] *:pl-6">
                        <h3 className="h-16 w-[210px] content-center bg-[#ECF2FE] font-semibold">작성일</h3>
                        <p className="flex flex-1">YYYY-MM-DD HH:MM:SS</p>
                    </div>
                </section>
            )}
            {children}
            <NoticePreviewModalContent isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        </form>
    );
};

export default FormSection;
