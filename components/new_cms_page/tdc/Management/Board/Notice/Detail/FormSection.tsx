'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';
import NoticePreviewModalContent from './NoticePreviewModalContent';
import RadioBox from '@/components/new_cms/common/RadioBox';
import { IS_VISIBLE, IS_HEADER_FIXED } from '@/lib/data/common/dropdown';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children, state }: Props) => {
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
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

            <FormField label="내용">
                <div className="flex w-full flex-col gap-[10px]">
                    <Textarea name="description" placeholder="웹 에디터 영역" />
                    <Button width="w-[120px]" variant="blue" fontWeight="bold" onClick={() => setIsPreviewOpen(true)} className="self-end">
                        미리보기
                    </Button>
                </div>
            </FormField>

            <FormField label="첨부파일">
                <FilePicker name="files" />
            </FormField>

            {children}
            <NoticePreviewModalContent isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
        </form>
    );
};

export default FormSection;
