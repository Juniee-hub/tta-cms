'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import EventFormSection from './EventFormSection';
import NewsFormSection from './NewsFormSection';

interface Props {
    children: React.ReactNode;
    defaultCategory: string;
    defaultLocation: string;
}

const LOCATION = {
    title: '국내/외',
    data: ['국내', '해외'],
};

const CATEGORY = {
    title: '카테고리',
    data: ['행사', '뉴스'],
};

const FormSection = ({ children, defaultCategory, defaultLocation }: Props) => {
    const [category, setCategory] = useState<string>(defaultCategory);
    const [location, setLocation] = useState<string>(defaultLocation);

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label={LOCATION.title} isRequired>
                <RadioBox datas={LOCATION.data} name="country" onChange={(e) => setLocation(e.target.value)} checkedValue={location} />
            </FormField>

            <FormField label={CATEGORY.title} isRequired isFullWidth={false}>
                <RadioBox datas={CATEGORY.data} name="category" onChange={(e) => setCategory(e.target.value)} checkedValue={category} />
            </FormField>

            {category === '행사' ? <EventFormSection /> : <NewsFormSection />}

            {children}
        </form>
    );
};

export default FormSection;
