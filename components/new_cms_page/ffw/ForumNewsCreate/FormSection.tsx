'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SearchDropdown from '@/components/new_cms/common/dropdown/SearchDropdown';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import TranslateButton from '@/components/new_cms/common/TranslateButton';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import FormFile from '@/components/new_cms/common/form/FormFile';
import CheckBox from '@/components/new_cms/common/CheckBox';

interface DropdwonType {
    tech: string;
    org: string;
}

interface Props {
    children: React.ReactNode;
}

const LOCATION = {
    title: '국내/외',
    data: ['국내', '해외'],
};

const CATEGORY = {
    title: '카테고리',
    data: ['행사', '뉴스'],
};

const TECH_DROPDOWN_ITEMS = ['전체', 'SW_AI', '디바이스', '미래통신-전파', '방송-컨텐츠', '블록체인-융합', '차세대보안'];
const ORG_DROPDOWN_ITEMS = ['기구명', '기구명1', '기구명2', '기구명3'];

const FormSection = ({ children }: Props) => {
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
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
            <FormField label={LOCATION.title} isRequired>
                <RadioBox datas={LOCATION.data} name="country" />
            </FormField>

            <FormField label={CATEGORY.title} isRequired isFullWidth={false}>
                <RadioBox datas={CATEGORY.data} name="category" />
            </FormField>
            <FormField label="상태" isFullWidth={false}>
                <Input name="state" />
            </FormField>

            <FormField label="발행일" isFullWidth={false}>
                <FormInputCalendar />
            </FormField>
            <FormField label="등록일" isFullWidth={false}>
                <FormInputCalendar defaultValue={today} disabled />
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

            <FormField label="영어 Summary" labelChildren={<TranslateButton title="한국어로 번역" />}>
                <Textarea placeholder="웹 에디터 영역 노출" name="koreanSummary" />
            </FormField>

            <FormField label="한글 Summary">
                <Textarea placeholder="웹 에디터 영역 노출" name="koreanSummary" />
            </FormField>

            <FormField label="행사기간" isRequired>
                <div className="flex w-full flex-col gap-[10px]">
                    <FormSubField title="시작일" hasBorder>
                        <FormInputCalendar width="w-[496px]" />
                    </FormSubField>
                    <FormSubField title="종료일">
                        <FormInputCalendar width="w-[496px]" />
                    </FormSubField>
                </div>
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

            <FormField label="영어 본문" labelChildren={<TranslateButton title="한국어로 번역" />}>
                <Textarea value="txt" name="englishContent" />
            </FormField>

            <FormField label="한글 본문">
                <Textarea value="txt" name="koreanContent" />
            </FormField>

            <FormField label="첨부파일">
                <FormFile name="files" />
            </FormField>

            <FormField label="원문 URL">
                <Input placeholder="원문 URL을 입력하세요." name="url" value="Http://" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
