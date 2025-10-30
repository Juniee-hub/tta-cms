'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';

const PopupDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';
    const editFormData = {
        content: '',
    };
    const [radioItems, setRadioItems] = useState({
        state: '',
    });
    const stateRadioItems = ['사용', '미사용'];

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="제목">
                    <Input name="title" placeholder="제목 입력란입니다." />
                </FormField>
                <FormField label="내용">
                <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={editFormData.content || ''}
                        editorConfig={{
                            id: 'PopupDetailContent',
                            initData: editFormData.content || '',
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
                <FormField label="팝업창 규격">
                    <div className="flex w-full flex-col gap-[10px] *:h-11">
                        <FormSubField>
                            <h3 className="w-24">가로(width)</h3>
                            <Input name="width" />
                        </FormSubField>
                        <FormSubField>
                            <h3 className="w-24">세로(height)</h3>
                            <Input name="height" />
                        </FormSubField>
                    </div>
                </FormField>
                <FormField label="게시기간">
                    <div className="flex items-center gap-3">
                        <FormInputCalendar name="startDate" width="w-[245px]" />
                        ~
                        <FormInputCalendar name="endDate" width="w-[245px]" />
                    </div>
                </FormField>
                <FormField label="순서">
                    <Input name="order" placeholder="순서 입력란입니다. * 1~99 숫자가 낮을수록 가장 우선순위로 노출됩니다." />
                </FormField>
                <FormField label="사용여부">
                    <RadioBox name="state" datas={stateRadioItems} checkedValue={radioItems.state} onChange={(e) => setRadioItems({ ...radioItems, state: e.target.value })} />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default PopupDetail;
