'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';
import InfoSection from './InfoSection';

export type InfoDataType = {
    id: number;
    country: string;
    affiliation: string;
    convenerName: string;
    active: string;
    termStartDate?: string;
    termEndDate?: string;
};

interface Props {
    children: React.ReactNode;
    isCreate?: boolean;
}

const BasicInfoFormSection = ({ children, isCreate }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        state: '선택',
        type: '선택',
        techCouncil: '선택',
        active: '선택',
    });
    const [viceSecretaryInfoDatas, setViceSecretaryInfoDatas] = useState<InfoDataType[]>([
        {
            id: 1,
            country: '선택',
            affiliation: '선택',
            convenerName: '',
            active: '선택',
        },
    ]);
    const [defaultInfoDatas, setDefaultInfoDatas] = useState<InfoDataType[]>([
        {
            id: 1,
            country: '선택',
            affiliation: '선택',
            convenerName: '',
            active: '선택',
            termStartDate: '',
            termEndDate: '',
        },
    ]);

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
    };

    return (
        <form className="mt-5 flex flex-wrap text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-col gap-[10px]">
                <SubTitle>기본 정보</SubTitle>
                <div className="border-t border-[#052561]">
                    <FormField label="상태">
                        <Dropdown
                            label={dropdownItems.state}
                            items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                            currentValue={dropdownItems.state}
                            onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                            width="w-[520px]"
                        />
                    </FormField>
                    <FormField label="위원회 구분">
                        <Dropdown
                            label={dropdownItems.type}
                            items={SPECIALIZED_COMMITTEE.TS_SC_TYPE}
                            currentValue={dropdownItems.type}
                            onChangeValue={(value) => setDropdownItems({ ...dropdownItems, type: value })}
                            width="w-[520px]"
                        />
                    </FormField>
                    <FormField label="위원회명(SC_NO)">
                        <Input name="scNo" placeholder="위원회명 입력란입니다." className="w-[520px]" />
                    </FormField>
                    <FormField label="SC 국문">
                        <Input name="scKor" placeholder="SC 국문 입력란입니다." className="w-[520px]" />
                    </FormField>
                    <FormField label="SC 영문">
                        <Input name="scEng" placeholder="SC 영문 입력란입니다." className="w-[520px]" />
                    </FormField>
                    <FormField label="기술심의회">
                        <Dropdown
                            label={dropdownItems.techCouncil}
                            items={SPECIALIZED_COMMITTEE.TS_SC_TYPE}
                            currentValue={dropdownItems.techCouncil}
                            onChangeValue={(value) => setDropdownItems({ ...dropdownItems, techCouncil: value })}
                            width="w-[520px]"
                        />
                    </FormField>
                    {isCreate ? (
                        <>
                            <FormField label="대표 전문위원">
                                <Input name="chiefExpert" placeholder="대표 전문위원 입력란입니다." className="w-[520px]" />
                            </FormField>
                        </>
                    ) : (
                        <>
                            <FormField label="대표 전문위원">대표 전문위원명</FormField>
                            <FormField label="생성일/폐지일">YYYY-MMDD HH:MM:SS / YYYY-MMDD HH:MM:SS</FormField>
                        </>
                    )}
                </div>
            </section>

            <InfoSection label="간사 정보" type="viceSecretary" infoDatas={viceSecretaryInfoDatas} setInfoDatas={setViceSecretaryInfoDatas} />
            <InfoSection label="의장 정보" infoDatas={defaultInfoDatas} setInfoDatas={setDefaultInfoDatas} />

            {children}
        </form>
    );
};

export default BasicInfoFormSection;
