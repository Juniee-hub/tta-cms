'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { GD } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import MemberSearchModalContent from './MemberSearchModalContent';

interface DropdownItemType {
    committee_type: string;
    specialized_committee_type: string;
    wg: string;
    stakeholderType: string;
}

const GDCreate = () => {
    const [isMemberSearchModalOpen, setIsMemberSearchModalOpen] = useState(false);
    const [memberName, setMemberName] = useState('');
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committee_type: '선택',
        specialized_committee_type: '선택',
        wg: '선택',
        stakeholderType: '선택',
    });

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const labelHandler = (key: keyof DropdownItemType, label: string) => {
        if (dropdownItems[key] === '선택') {
            return label;
        }
        return `${dropdownItems[key]}`;
    };

    return (
        <>
            <Title>GD 관리</Title>
            <h3 className="mt-5 text-[15px] text-[#58616A]">* ISOSEC JTC1에 등록된 위원을 기반으로 검색합니다.</h3>
            <form className="mt-[10px] flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="회원명">
                    <Input name="Name" placeholder="검색어를 입력해주세요." className="w-[520px]" value={memberName} onChange={(e) => setMemberName(e.target.value)} />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" className="ml-[10px]" onClick={() => setIsMemberSearchModalOpen(true)}>
                        검색
                    </Button>
                </FormField>
                <FormField label="영문이름" isRequired>
                    <div className="flex gap-[10px]">
                        <Input name="lastName" placeholder="성" className="w-[254px]" />
                        <Input name="firstName" placeholder="이름" className="w-[254px]" />
                        <Input name="titleName" placeholder="호칭(Mr, Ms, Dr, Prof.)" className="w-[254px]" />
                    </div>
                </FormField>
                <FormField label="위원회 구분" isRequired>
                    <Dropdown
                        label={labelHandler('committee_type', '위원회 구분')}
                        items={GD.COMMITTEE_TYPE.slice(1)}
                        currentValue={dropdownItems.committee_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committee_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="소속위원회" isRequired>
                    <Dropdown
                        label={labelHandler('specialized_committee_type', '전문위원회')}
                        items={GD.SPECIALIZED_COMMITTEE_TYPE.slice(1)}
                        currentValue={dropdownItems.specialized_committee_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specialized_committee_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="WG" isRequired>
                    <Dropdown
                        label={labelHandler('wg', 'WG')}
                        items={GD.WG.slice(1)}
                        currentValue={dropdownItems.wg}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, wg: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="이해관계자분류" isRequired>
                    <Dropdown
                        label={labelHandler('stakeholderType', '이해관계자분류')}
                        items={GD.STAKEHOLDER_TYPE}
                        currentValue={dropdownItems.stakeholderType}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, stakeholderType: value })}
                        width="w-[520px]"
                    />
                </FormField>

                <FormField label="소속기관이름(영문)" isRequired>
                    <Input name="affiliationName" className="w-[520px]" />
                </FormField>
                <FormField label="등록근거" isRequired>
                    <Input name="registrationReason" className="w-[520px]" />
                </FormField>
                <FormField label="신청사유" isRequired>
                    <Input name="applicationReason" className="w-[520px]" />
                </FormField>
                <FormField label="장기계획" isRequired>
                    <Input name="longTermPlan" className="w-[520px]" />
                </FormField>
            </form>

            <BottomSection />
            <MemberSearchModalContent isOpen={isMemberSearchModalOpen} onClose={() => setIsMemberSearchModalOpen(false)} setMemberName={setMemberName} />
        </>
    );
};

export default GDCreate;
