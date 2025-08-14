'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import { usePathname } from 'next/navigation';

const CarouselTextDetail = () => {
    const pathname = usePathname();
    const isCreate = pathname?.split('/').pop() === 'create';

    const [radioItems, setRadioItems] = useState({
        state: '',
        url: '',
    });
    const urlRadioItems = ['새창', '현재창'];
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
                <FormField label="제목(상단)">
                    <Input name="titleTop" placeholder="제목 입력란입니다." />
                </FormField>
                <FormField label="제목(중단)">
                    <Input name="titleMiddle" placeholder="제목 입력란입니다." />
                </FormField>
                <FormField label="제목(하단)">
                    <Input name="titleBottom" placeholder="제목 입력란입니다." />
                </FormField>
                <FormField label="URL">
                    <div className="flex w-full flex-col gap-[10px] *:h-10">
                        <FormSubField>
                            <Input name="url" placeholder="URL 입력란입니다." />
                        </FormSubField>
                        <FormSubField>
                            <RadioBox name="url" datas={urlRadioItems} checkedValue={radioItems.url} onChange={(e) => setRadioItems({ ...radioItems, url: e.target.value })} />
                        </FormSubField>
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

export default CarouselTextDetail;
