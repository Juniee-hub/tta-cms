'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SearchDropdown from '@/components/new_cms/common/dropdown/SearchDropdown';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import TranslateButton from '@/components/new_cms/common/TranslateButton';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { ORG_DROPDOWN_ITEMS, TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import FilePicker from '@/components/new_cms/common/FilePicker';

interface DropdwonType {
    tech: string;
    org: string;
}

const EventFormSection = () => {
    const [dropdownState, setDropdownState] = useState<DropdwonType>({
        tech: '전체',
        org: '전체',
    });
    const today = new Date().toISOString().split('T')[0];
    const [countryCheck, setCountryCheck] = useState<string>('');
    const [countryInput, setCountryInput] = useState<string>('');

    const handleDropdownChange = (key: keyof DropdwonType, value: string) => {
        setDropdownState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const handleCheckBoxChange = (id: string) => {
        if (countryCheck === id) {
            setCountryInput('');
            return setCountryCheck('');
        }

        setCountryInput(id);
        return setCountryCheck(id);
    };

    return (
        <>
            <FormField label="상태" isFullWidth={false}>
                <Input name="state" />
            </FormField>

            <FormField label="발행일" isFullWidth={false}>
                <FormInputCalendar name="publishDate" />
            </FormField>
            <FormField label="등록일" isFullWidth={false}>
                <FormInputCalendar name="registerDate" defaultValue={today} disabled />
            </FormField>

            <FormField label="기구명" isRequired isFullWidth={false}>
                <SearchDropdown
                    label={labelHandler('기구명', dropdownState.org)}
                    items={ORG_DROPDOWN_ITEMS}
                    currentValue={dropdownState.org}
                    onChangeValue={(value) => handleDropdownChange('org', value)}
                />
            </FormField>
            <FormField label="기술분야" isRequired isFullWidth={false}>
                <Dropdown
                    label={labelHandler('기술분야', dropdownState.tech)}
                    items={TECH_DROPDOWN_ITEMS}
                    currentValue={dropdownState.tech}
                    onChangeValue={(value) => handleDropdownChange('tech', value)}
                />
            </FormField>

            <FormField label="원문 제목" isRequired gap="gap-[10px]">
                <Input placeholder="원문 제목을 입력해주세요." name="title" />
                <TranslateButton title="한국어로 번역" />
            </FormField>

            <FormField label="제목 번역">
                <Input placeholder="번역된 한글 제목을 입력하세요. (국외 포럼만 해당)" name="titleTranslation" />
            </FormField>

            <FormField label="작성자">
                <Input placeholder="작성자를 입력하세요." name="author" />
            </FormField>

            <FormField label="Summary">
                <Textarea placeholder="웹 에디터 영역 노출" name="summary" />
            </FormField>

            <FormField label="행사기간" isRequired>
                <Input placeholder="행사기간을 입력하세요." name="eventPeriod" />
            </FormField>

            <FormField label="장소">
                <div className="flex w-full flex-col gap-[10px]">
                    <FormSubField title="Place, City, State" hasBorder>
                        <Input name="place" />
                    </FormSubField>
                    <FormSubField title="Country" isRequired>
                        <Input name="country" value={countryInput} disabled={countryCheck !== ''} />
                        <CheckBox id={'online'} content="Online" isSelected={countryCheck === 'online'} onChange={() => handleCheckBoxChange('online')} />
                        <CheckBox id={'virtual'} content="Virtual" isSelected={countryCheck === 'virtual'} onChange={() => handleCheckBoxChange('virtual')} />
                    </FormSubField>
                </div>
            </FormField>

            <FormField label="Host">
                <Input name="host" />
            </FormField>

            <FormField label="본문" isRequired>
                <Textarea placeholder="웹 에디터 영역 노출" name="content" />
            </FormField>

            <FormField label="첨부파일">
                <FilePicker name="files" multiple description="첨부파일은 gif, png, jpg, pdf 파일만 선택 가능합니다." accept="image/gif, image/png, image/jpeg, application/pdf" />
            </FormField>

            <FormField label="원문 URL">
                <Input name="url" placeholder="Http://" />
            </FormField>
        </>
    );
};

export default EventFormSection;
