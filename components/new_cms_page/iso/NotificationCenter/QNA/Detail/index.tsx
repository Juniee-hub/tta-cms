'use client';

import { usePathname } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import BottomSection from './BottomSection';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';

const NotificationQNADetail = () => {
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
            <SubTitle className="text-[15px]">Q&A {isCreate ? '답변 등록' : '수정'}</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="등록일">YYYY-MM-DD</FormField>
                <FormField label="제목">제목</FormField>
                <FormField label="작성자 ID" isFullWidth={false}>
                    작성자 ID
                </FormField>
                <FormField label="이메일" isFullWidth={false}>
                    email@email.com
                </FormField>
                <FormField label="내용">
                    <h3 className="h-[130px]">사용자 질문 내용</h3>
                </FormField>
                <FormField label="답변" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={editFormData.content || ''}
                        editorConfig={{
                            id: 'NotificationQNADetailContent',
                            initData: editFormData.content || '',
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker name="file" />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default NotificationQNADetail;
