'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';

const NotificationFAQDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';
    const editFormData = {
        content: '',
    };
    const [radioItems, setRadioItems] = useState({
        visible: '',
        topFixed: '',
    });
    const visibleRadioItems = ['표출', '미표출'];
    const topFixedRadioItems = ['고정', '미고정'];

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <>
            <SubTitle className="text-[15px]">FAQ</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="표출 여부" isRequired>
                    <RadioBox name="visible" datas={visibleRadioItems} checkedValue={radioItems.visible} onChange={(e) => setRadioItems({ ...radioItems, visible: e.target.value })} />
                </FormField>
                <FormField label="상단고정" isRequired>
                    <RadioBox name="topFixed" datas={topFixedRadioItems} checkedValue={radioItems.topFixed} onChange={(e) => setRadioItems({ ...radioItems, topFixed: e.target.value })} />
                </FormField>
                <FormField label="질문" isRequired>
                    <Textarea name="question" placeholder="질문 입력란입니다." />
                </FormField>
                <FormField label="내용" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={editFormData.content || ''}
                        editorConfig={{
                            id: 'NotificationFAQDetailContent',
                            initData: editFormData.content || '',
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default NotificationFAQDetail;
