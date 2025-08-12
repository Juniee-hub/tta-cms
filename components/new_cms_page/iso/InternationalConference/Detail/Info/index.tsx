import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { INTERNATIONAL_CONFERENCE } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    isCreate: boolean;
}

interface DropdownItemType {
    committee_type: string;
    specialized_committee_type: string;
    wg: string;
    country: string;
    city: string;
    is_representative: string;
    hod: string;
    state: string;
}

const InternationalConferenceDetailInfo = ({ isCreate }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committee_type: '선택',
        specialized_committee_type: '선택',
        wg: '선택',
        country: '선택',
        city: '선택',
        is_representative: '선택',
        hod: '선택',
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
                        items={INTERNATIONAL_CONFERENCE.COMMITTEE_TYPE.slice(1)}
                        currentValue={dropdownItems.committee_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committee_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="전문위원회">
                    <Dropdown
                        label={dropdownItems.specialized_committee_type}
                        items={INTERNATIONAL_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE.slice(1)}
                        currentValue={dropdownItems.specialized_committee_type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, specialized_committee_type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="WG 그룹">
                    <Dropdown
                        label={dropdownItems.wg}
                        items={INTERNATIONAL_CONFERENCE.WG}
                        currentValue={dropdownItems.wg}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, wg: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의명">
                    <Input name="conferenceName" placeholder="회의명 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="회의 기간">
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar name="conferenceDateFront" width="w-[250px]" />
                        ~
                        <FormInputCalendar name="conferenceDateBack" width="w-[250px]" />
                    </div>
                </FormField>
                <FormField label="회의 장소(국가)">
                    <Dropdown
                        label={dropdownItems.country}
                        items={INTERNATIONAL_CONFERENCE.COUNTRY}
                        currentValue={dropdownItems.country}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, country: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의 장소(도시)">
                    <Dropdown
                        label={dropdownItems.city}
                        items={INTERNATIONAL_CONFERENCE.CITY}
                        currentValue={dropdownItems.city}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, city: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="총 참여인원">
                    <Input name="totalParticipants" placeholder="총 참여인원 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="대표단 구성">
                    <Dropdown
                        label={dropdownItems.is_representative}
                        items={INTERNATIONAL_CONFERENCE.IS_REPRESENTATIVE}
                        currentValue={dropdownItems.is_representative}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, is_representative: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="HoD">
                    <Dropdown
                        label={dropdownItems.hod}
                        items={INTERNATIONAL_CONFERENCE.HOD}
                        currentValue={dropdownItems.hod}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, hod: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="사용여부">
                    <Dropdown
                        label={dropdownItems.state}
                        items={INTERNATIONAL_CONFERENCE.STATE}
                        currentValue={dropdownItems.state}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="등록일">
                    <div>- / YYYY-MM-DD HH:MM:SS</div>
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default InternationalConferenceDetailInfo;
