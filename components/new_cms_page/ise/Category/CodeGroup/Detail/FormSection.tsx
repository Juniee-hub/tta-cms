'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Textarea from '@/components/ui/new-cms/Textarea';
import { CODE_GROUP } from '@/lib/data/ise/dropdown';
import BottomSection from './BottomSection';

//TODO: 데이터에 따라 세팅값 설정 필요 ( 코드 번호 등 )

interface Props {
    state: string;
}

const FormSection = ({ state }: Props) => {
    const isCreate = state === 'create';
    const [StateDropdown, setStateDropdown] = useState<string>('선택');

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요 ( dropdown 값 전달 필요 )
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="코드 그룹명" isRequired>
                    <Input name="name" placeholder="코드 그룹명 입력란입니다." />
                </FormField>
                {!isCreate && <FormField label="코드 번호">49 (자동생성)</FormField>}
                <FormField label="사용여부">
                    <Dropdown label={StateDropdown} items={CODE_GROUP.STATE} currentValue={StateDropdown} onChangeValue={(value) => setStateDropdown(value)} />
                </FormField>
                <FormField label="코드 그룹 설명">
                    <Textarea name="description" placeholder="코드 그룹 설명 입력란입니다." />
                </FormField>
                <BottomSection state={state} />
            </section>
        </form>
    );
};

export default FormSection;
