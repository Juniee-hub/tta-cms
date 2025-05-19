'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import SearchDropdown from '@/components/new_cms/common/dropdown/SearchDropdown';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import TextArea from '@/components/ui/new-cms/Textarea';
import SubField from '@/components/new_cms/common/form/FormSubField';
import FormFile from '@/components/new_cms/common/form/FormFile';

type DropdwonType = {
    org: string;
    tech: string;
    scope: string;
};

interface Props {
    children: React.ReactNode;
}

const VISIBLE = {
    title: '포럼관리 노출 여부',
    data: ['노출', '비노출'],
};

const SCOPE_DROPDOWN_ITEMS = ['전체', '국내포럼', '국외포럼'];
const TECH_DROPDOWN_ITEMS = ['전체', 'SW_AI', '디바이스', '미래통신-전파', '방송-컨텐츠', '블록체인-융합', '차세대보안'];
const ORG_DROPDOWN_ITEMS = ['기구명', '기구명1', '기구명2', '기구명3'];

const FormSection = ({ children }: Props) => {
    const [isVisible, setIsVisible] = useState<string>('');
    const [dropdownState, setDropdownState] = useState<DropdwonType>({
        org: '전체',
        tech: '전체',
        scope: '전체',
    });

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
            <FormField label={VISIBLE.title} isRequired>
                <RadioBox datas={VISIBLE.data} name="visible" onChange={(e) => setIsVisible(e.target.value)} checkedValue={isVisible} />
            </FormField>

            <FormField label="기구명" isFullWidth={false} isRequired>
                <SearchDropdown
                    label={labelHandler('기구명', dropdownState.org)}
                    items={ORG_DROPDOWN_ITEMS}
                    currentValue={dropdownState.org}
                    onChangeValue={(value) => handleDropdownChange('org', value)}
                />
            </FormField>
            <FormField label="정식명칭" isFullWidth={false}>
                <Input name="forumName" />
            </FormField>

            <FormField label="기술분야" isFullWidth={false} isRequired>
                <Dropdown
                    label={labelHandler('기술분야', dropdownState.tech)}
                    items={TECH_DROPDOWN_ITEMS}
                    currentValue={dropdownState.tech}
                    onChangeValue={(value) => handleDropdownChange('tech', value)}
                />
            </FormField>
            <FormField label="국내/외 구분" isFullWidth={false} isRequired>
                <Dropdown
                    label={labelHandler('전체', dropdownState.scope)}
                    items={SCOPE_DROPDOWN_ITEMS}
                    currentValue={dropdownState.scope}
                    onChangeValue={(value) => handleDropdownChange('scope', value)}
                />
            </FormField>

            <FormField label="설립 목적">
                <Input name="purpose" />
            </FormField>

            <FormField label="설립일">
                <FormInputCalendar name="foundationDate" width="w-[560px]" />
            </FormField>

            <FormField label="조직도">
                <TextArea name="organizationChart" placeholder="웹 에디터 영역노출" />
            </FormField>

            <FormField label="대표역할" isRequired>
                <Input name="representativeRole" />
            </FormField>

            <FormField label="주요역할" isRequired>
                <Input name="mainRole" />
            </FormField>

            <FormField label="표준화절차 및 작업결과물">
                <TextArea name="standardizationProcedure" placeholder="웹 에디터 영역노출" />
            </FormField>

            <FormField label="주요표준">
                <TextArea name="mainStandard" />
            </FormField>

            <FormField label="회의개체">
                <TextArea name="meetingEntity" />
            </FormField>

            <FormField label="참가자격 및 회비">
                <TextArea name="participationQualification" />
            </FormField>

            <FormField label="주요 회원사" isRequired>
                <TextArea name="mainMember" />
            </FormField>

            <FormField label="Mou 현황">
                <TextArea name="mouStatus" />
            </FormField>

            <FormField label="전년대비 특이사항">
                <TextArea name="specialFeatures" />
            </FormField>

            <FormField label="사무국">
                <div className="flex w-full flex-col gap-[10px]">
                    <SubField title="홈페이지" hasBorder>
                        <Input name="officeHomepage" />
                    </SubField>
                    <SubField title="담당자" hasBorder>
                        <Input name="officeManager" />
                    </SubField>
                    <SubField title="사무국" hasBorder>
                        <Input name="office" />
                    </SubField>
                    <SubField title="사무국 주소" hasBorder>
                        <Input name="officeAddress" />
                    </SubField>
                    <SubField title="전화" hasBorder>
                        <Input name="officePhone" />
                    </SubField>
                    <SubField title="E-mail" hasBorder>
                        <Input name="officeEmail" />
                    </SubField>
                </div>
            </FormField>

            <FormField label="로고 이미지">
                <FormFile name="logoImage" />
            </FormField>

            <FormField label="첨부파일">
                <FormFile name="files" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
