'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { MEMBER } from '@/lib/data/iso/dropdown';

type DropdownType = {
    specializedCommitteeType: string;
    affiliatedCommitteeType: string;
    wg: string;
    position: string;
};

type CommitteeAuthorizationItemType = {
    id: number;
    dropdown: DropdownType;
    checked: boolean;
};

interface Props {
    committeeAuthorizationItems: CommitteeAuthorizationItemType[];
    setCommitteeAuthorizationItems: (items: CommitteeAuthorizationItemType[]) => void;
}
const CommitteeAuthorization = ({ committeeAuthorizationItems, setCommitteeAuthorizationItems }: Props) => {
    const [nextId, setNextId] = useState(() => (committeeAuthorizationItems.length > 0 ? Math.max(...committeeAuthorizationItems.map((item) => item.id)) + 1 : 1));

    const DropdownWrapper = ({ label, children }: { label: string; children: React.ReactNode }) => {
        return (
            <div className="flex h-11 items-center gap-[10px]">
                <h3 className="font-semibold">{label}</h3>
                {children}
            </div>
        );
    };

    const CommitteeAuthorizationActions = {
        add: () => {
            setCommitteeAuthorizationItems([
                ...committeeAuthorizationItems,
                { id: nextId, dropdown: { specializedCommitteeType: '', affiliatedCommitteeType: '', wg: '', position: '' }, checked: false },
            ]);
            setNextId(nextId + 1);
        },
        delete: () => {
            setCommitteeAuthorizationItems(committeeAuthorizationItems.filter((item) => !item.checked));
        },
    };

    const CommitteeAuthorizationActionSection = () => {
        return (
            <div className="mt-[10px] flex gap-[10px]">
                <Button width="w-[84px]" variant="red" fontWeight="bold" onClick={() => CommitteeAuthorizationActions.delete()}>
                    삭제
                </Button>
                <Button width="w-[84px]" variant="navy" fontWeight="bold" onClick={() => CommitteeAuthorizationActions.add()}>
                    추가
                </Button>
            </div>
        );
    };

    return (
        <>
            <section className="mt-5 flex w-full flex-col *:content-center">
                <h2 className="text-lg font-semibold">위원회 권한</h2>
                <div className="mt-[10px] border-t border-[#052561]" />
                {committeeAuthorizationItems.map((item) => (
                    <div className="flex flex-1 place-items-center gap-5 border-b border-[#CDD1D0] p-[10px]" key={item.id}>
                        <CheckBox
                            key={item.id}
                            id={item.id}
                            content={''}
                            isSelected={item.checked}
                            onChange={() => {
                                setCommitteeAuthorizationItems(
                                    committeeAuthorizationItems.map((currentItem) => (item.id === currentItem.id ? { ...currentItem, checked: !currentItem.checked } : currentItem))
                                );
                            }}
                        />
                        <DropdownWrapper label="위원회 구분">
                            <Dropdown
                                label={item.dropdown.specializedCommitteeType || '선택'}
                                width="w-[150px]"
                                items={MEMBER.SPECIALIZED_COMMITTEE_TYPE.slice(1)}
                                currentValue={item.dropdown.specializedCommitteeType}
                                onChangeValue={() => {}}
                            />
                        </DropdownWrapper>
                        <DropdownWrapper label="소속 위원회">
                            <Dropdown
                                label={item.dropdown.specializedCommitteeType || '선택'}
                                width="w-[150px]"
                                items={MEMBER.AFFILIATED_COMMITTEE_TYPE.slice(1)}
                                currentValue={item.dropdown.affiliatedCommitteeType}
                                onChangeValue={() => {}}
                            />
                        </DropdownWrapper>
                        <DropdownWrapper label="WG">
                            <Dropdown
                                label={item.dropdown.wg || '선택'}
                                width="w-[150px]"
                                items={MEMBER.SPECIALIZED_COMMITTEE_TYPE.slice(1)}
                                currentValue={item.dropdown.wg}
                                onChangeValue={() => {}}
                            />
                        </DropdownWrapper>
                        <DropdownWrapper label="직책">
                            <Dropdown label={item.dropdown.position || '선택'} width="w-[150px]" items={MEMBER.STATE.slice(1)} currentValue={item.dropdown.position} onChangeValue={() => {}} />
                        </DropdownWrapper>
                    </div>
                ))}
            </section>
            <CommitteeAuthorizationActionSection />
        </>
    );
};

export default CommitteeAuthorization;
