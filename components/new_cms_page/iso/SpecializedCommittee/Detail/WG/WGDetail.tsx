'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TabSection from '../TabSection';
import BasicInfoFormSection from '../BasicInfoFormSection';
import BottomSection from './BottomSection';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';
import InfoSection from '../InfoSection';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import { InfoDataType } from '../BasicInfoFormSection';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Button from '@/components/ui/new-cms/Button';

export type TapType = 'TS/SC 기본 정보' | 'WG 세팅';

const WGDetail = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('WG 세팅');
    const pathname = usePathname();
    const isCreate = !Number(pathname?.split('/').pop());

    const [dropdownItems, setDropdownItems] = useState({
        category: '선택',
        state: '선택',
    });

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

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
    };

    return (
        <>
            <Title>전문위원회 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            {currentTap === 'TS/SC 기본 정보' ? (
                <BasicInfoFormSection isCreate={isCreate}>
                    <BottomSection isCreate={isCreate} />
                </BasicInfoFormSection>
            ) : (
                <form className="mt-5 flex flex-wrap text-[15px]" onSubmit={handleSubmit}>
                    <section className="flex w-full flex-col gap-[10px]">
                        <SubTitle>기본 정보</SubTitle>
                        <div className="border-t border-[#052561]">
                            <FormField label="WG 구분">
                                <Dropdown
                                    label={dropdownItems.category}
                                    items={SPECIALIZED_COMMITTEE.TS_SC_TYPE}
                                    currentValue={dropdownItems.category}
                                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, category: value })}
                                    width="w-[520px]"
                                />
                            </FormField>
                            <FormField label="WG 약어">
                                <div className="flex flex-col gap-[10px]">
                                    <FormSubField>
                                        <Input name="abbreviation" placeholder="WG 약어 입력란입니다." className="w-[520px]" />
                                    </FormSubField>
                                    <FormSubField>
                                        <p className="font-normal text-[#0B50D0]">* 입력한 약어는 위원회의 워킹그룹명으로 반영됩니다.</p>
                                    </FormSubField>
                                </div>
                            </FormField>
                            <FormField label="WG 국문">
                                <Input name="nameKo" placeholder="WG 국문 입력란입니다." className="w-[520px]" />
                            </FormField>
                            <FormField label="SC 영문">
                                <Input name="scEng" placeholder="SC 영문 입력란입니다." className="w-[520px]" />
                            </FormField>
                            <FormField label="처리상태">
                                <Dropdown
                                    label={dropdownItems.state}
                                    items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                                    currentValue={dropdownItems.state}
                                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                                    width="w-[520px]"
                                />
                            </FormField>
                        </div>
                    </section>

                    <InfoSection label="의장 정보" infoDatas={defaultInfoDatas} setInfoDatas={setDefaultInfoDatas} />
                    <BottomSection isCreate={isCreate} />
                </form>
            )}
        </>
    );
};

export default WGDetail;
