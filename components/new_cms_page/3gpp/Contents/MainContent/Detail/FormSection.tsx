'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import SearchDropdown from '@/components/new_cms/common/dropdown/SearchDropdown';
import FormFile from '@/components/new_cms/common/form/FormFile';
import { CONTENT_CATEGORY_DROPDOWN_ITEMS } from '@/lib/data/3gpp/dropdown';
import CheckBox from '@/components/new_cms/common/CheckBox';
import FormImgFile from '@/components/new_cms/common/form/FormImgFile';

type DropdwonType = {
    category: string;
};

interface Props {
    children: React.ReactNode;
    visible?: string | null;
    state?: string;
}

const VISIBLE = {
    title: '노출 여부',
    data: ['노출', '미노출'],
};

const FormSection = ({ children, visible, state }: Props) => {
    const [isVisible, setIsVisible] = useState<string>(visible || '');
    const [dropdownState, setDropdownState] = useState<DropdwonType>({
        category: '전체',
    });
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const isUpdate = state === 'update';

    const handleDropdownChange = (key: keyof DropdwonType, value: string) => {
        setDropdownState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="제목" isRequired>
                <Input name="title" placeholder="제목 입력란입니다." />
            </FormField>

            <FormField label="컨텐츠 분류" isRequired>
                <SearchDropdown
                    label={labelHandler('선택', dropdownState.category)}
                    items={CONTENT_CATEGORY_DROPDOWN_ITEMS}
                    currentValue={dropdownState.category}
                    onChangeValue={(value) => handleDropdownChange('category', value)}
                    width="w-1/2"
                />
            </FormField>

            <FormField label={VISIBLE.title}>
                <RadioBox datas={VISIBLE.data} name="visible" onChange={(e) => setIsVisible(e.target.value)} checkedValue={isVisible} />
            </FormField>

            <FormField label="구분">
                <div className="flex w-full flex-col gap-[10px] pl-[10px] *:flex *:items-center *:gap-[60px]">
                    <div>
                        <CheckBox id="file" content="File" onChange={() => setSelectedId('file')} isSelected={selectedId === 'file'} type="radio" width="w-[90px]" />
                        <FormFile name="file" hasDiscription={false} />
                    </div>
                    <div>
                        <CheckBox id="link" content="Link" onChange={() => setSelectedId('link')} isSelected={selectedId === 'link'} type="radio" width="w-[100px]" />
                        <Input name="link" placeholder="예시) http://www.3gpp.org" />
                    </div>
                    <div>
                        <CheckBox id="youtube" content="Youtube" onChange={() => setSelectedId('youtube')} isSelected={selectedId === 'youtube'} type="radio" width="w-[100px]" />
                        <Input name="youtube" placeholder="예시) http://www.3gpp.org" />
                    </div>
                </div>
            </FormField>

            <FormField label="이미지">
                <div className="pl-[10px]">
                    <FormImgFile name="image" description="권장 사이즈 450x300 (jpg, jpeg, png, gif 10MB 이하)" isDownload={isUpdate} />
                </div>
            </FormField>

            <FormField label="등록일">
                <Input name="registerDate" placeholder="YYYY-MM-DD HH:MM:SS" disabled />
            </FormField>

            <FormField label="수정일">
                <Input name="updatedDate" placeholder="YYYY-MM-DD HH:MM:SS" disabled />
            </FormField>
            {children}
        </form>
    );
};

export default FormSection;
