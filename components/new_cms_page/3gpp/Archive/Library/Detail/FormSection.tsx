'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import FilePicker from '@/components/new_cms/common/FilePicker';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Textarea from '@/components/ui/new-cms/Textarea';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { ARCHIVE } from '@/lib/data/3gpp/dropdown';

interface Props {
    children: React.ReactNode;
    defaultClassification?: string | null;
}

const RADIO_ITEMS = {
    VISIBLE: {
        title: '노출 여부',
        data: ['노출', '미노출'],
    },
};
const FormSection = ({ children, defaultClassification }: Props) => {
    const [radioItems, setRadioItems] = useState({
        visible: '',
    });
    const [dropdownItems, setDropdownItems] = useState({
        classification: defaultClassification || 'Downlink',
    });

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="제목" isRequired>
                <Input name="title" placeholder="제목 입력란입니다." className="w-[520px]" />
            </FormField>

            <FormField label="구분">
                <Dropdown
                    label={dropdownItems.classification}
                    items={ARCHIVE.LIBRARY}
                    currentValue={dropdownItems.classification}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, classification: value })}
                    width="w-[520px]"
                />
            </FormField>

            <FormField label="Release Date">
                <FormInputCalendar name="releaseDate" width="w-[520px]" />
            </FormField>

            <FormField label={RADIO_ITEMS.VISIBLE.title} isRequired>
                <RadioBox datas={RADIO_ITEMS.VISIBLE.data} name="visible" onChange={(e) => setRadioItems({ ...radioItems, visible: e.target.value })} checkedValue={radioItems.visible} />
            </FormField>

            <FormField label="첨부파일">
                <div className="pl-[10px]">
                    <FilePicker name="files" multiple description="첨부파일은 gif, png, jpg, pdf, zip 파일만 선택 가능합니다." accept=".gif, .png, .jpg, .pdf, .zip" />
                </div>
            </FormField>

            {dropdownItems.classification !== 'Documents' && (
                <FormField label="Patch Note">
                    <Textarea name="patchNote" placeholder="웹 에디터 영역" className="w-[520px]" />
                </FormField>
            )}

            {children}
        </form>
    );
};

export default FormSection;
