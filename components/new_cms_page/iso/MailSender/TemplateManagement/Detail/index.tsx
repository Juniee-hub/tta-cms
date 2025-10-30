'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import { usePathname } from 'next/navigation';

const MailSenderTemplateDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';
    const editFormData = {
        content: '',
    };

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="템플릿 제목">
                    <Input name="title" placeholder="템플릿 제목을 입력해주세요." />
                </FormField>
                <FormField label="내용" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={editFormData.content || ''}
                        editorConfig={{
                            id: 'MailSenderTemplateDetailContent',
                            initData: editFormData.content || '',
                        }}
                        newCmsConfig={{
                            Height: '390px',
                        }}
                        className="w-[760px]"
                    />
                </FormField>

                {!isCreate && (
                    <>
                        <FormField label="작성자">작성자명</FormField>
                        <FormField label="등록일">YYYY-MM-DD HH:MM:SS</FormField>
                    </>
                )}

                <BottomSection isCreate={isCreate} />
            </form>
        </>
    );
};

export default MailSenderTemplateDetail;

// 아키하바라, 아사쿠사, 우에노 전통시장 1일차
