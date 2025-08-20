import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    isCreate: boolean;
}

interface DropdownItemType {
    committee_type: string;
    specialized_committee_type: string;
    wg: string;
    conference_type: string;
    state: string;
}

const DomesticConferenceDetailInfo = ({ isCreate }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committee_type: '선택',
        specialized_committee_type: '선택',
        wg: '선택',
        conference_type: '선택',
        state: '선택',
    });

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="위원회 구분">
                    <Dropdown
                        label={dropdownItems.committee_type}
                        items={DOMESTIC_CONFERENCE.COMMITTEE_TYPE.slice(1)}
                        currentValue={dropdownItems.committee_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committee_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="전문위원회">
                    <Dropdown
                        label={dropdownItems.specialized_committee_type}
                        items={DOMESTIC_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE.slice(1)}
                        currentValue={dropdownItems.specialized_committee_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specialized_committee_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="WG 구분">
                    <Dropdown
                        label={dropdownItems.wg}
                        items={DOMESTIC_CONFERENCE.WG}
                        currentValue={dropdownItems.wg}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, wg: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의명">
                    <Input name="conferenceName" placeholder="회의명 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="회의 형태">
                    <Dropdown
                        label={dropdownItems.conference_type}
                        items={DOMESTIC_CONFERENCE.CONFERENCE_TYPE}
                        currentValue={dropdownItems.conference_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, conference_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의 일시">
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar name="conferenceDateFront" width="w-[250px]" />
                        ~
                        <FormInputCalendar name="conferenceDateBack" width="w-[250px]" />
                    </div>
                </FormField>
                <FormField label="회의장소">
                    <Input name="conferencePlace" placeholder="회의장소 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="총 참여인원">
                    <Input name="totalParticipants" placeholder="총 참여인원 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="참여 및 기고서 마감일">
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar name="reportDeadlineFront" width="w-[250px]" />
                        ~
                        <FormInputCalendar name="reportDeadlineBack" width="w-[250px]" />
                    </div>
                </FormField>
                <FormField label="사용여부">
                    <Dropdown
                        label={dropdownItems.state}
                        items={DOMESTIC_CONFERENCE.STATE}
                        currentValue={dropdownItems.state}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="등록일">
                    <Input name="registrationDate" placeholder="YYYY-MM-DD HH:MM:SS" className="w-[520px]" />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default DomesticConferenceDetailInfo;
