'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';

const FormSection = () => {
    return (
        <section className="mt-5 flex w-full flex-col gap-5 border-t border-[#052561] text-[15px]">
            <FormField label="수신자">
                <Input name="recipient" placeholder="수신자" className="w-[520px]" disabled />
            </FormField>
            <FormField label="제목">
                <Input name="subject" placeholder="제목" className="w-[520px]" disabled />
            </FormField>
            <FormField label="내용">
                <Textarea name="content" placeholder="내용" disabled />
            </FormField>
            <FormField label="발송일시">
                <Input name="sentDate" placeholder="발송일시" className="w-[520px]" disabled />
            </FormField>
            <FormField label="발송상태">
                <Input name="status" placeholder="발송상태" className="w-[520px]" disabled />
            </FormField>
        </section>
    );
};

export default FormSection;

