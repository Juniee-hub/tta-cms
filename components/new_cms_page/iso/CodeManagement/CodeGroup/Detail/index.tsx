'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';

const CodeGroupDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';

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
                <FormField label="코드그룹명">
                    <Input name="name" placeholder="코드그룹명 입력란입니다." />
                </FormField>
                <FormField label="사용여부">
                    <RadioBox name="state" datas={stateRadioItems} checkedValue={radioItems.state} onChange={(e) => setRadioItems({ ...radioItems, state: e.target.value })} />
                </FormField>
                {!isCreate && (
                    <FormField label="등록일">
                        <p className="p-[10px]">YYYY-MM-DD HH:MM:SS</p>
                    </FormField>
                )}
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default CodeGroupDetail;
