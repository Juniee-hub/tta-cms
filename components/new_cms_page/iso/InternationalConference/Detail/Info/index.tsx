import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { INTERNATIONAL_CONFERENCE } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { insertInternationalMeeting, InternationalMeeting } from '@/services/iso';
import { useToast } from '@/hooks/use-toast';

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
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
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

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        
        setIsLoading(true);
        try {
            const meetingData: InternationalMeeting = {
                useAt: dropdownItems.state === '사용' ? 'Y' : 'N',
                tbExpCmtRef: Number(dropdownItems.specialized_committee_type) || 0,
                confName: formData.get('conferenceName') as string,
                confPeriodStart: formData.get('conferenceDateFront') as string,
                confPeriodEnd: formData.get('conferenceDateBack') as string,
                confType: dropdownItems.committee_type,
                confAreaRef: `${dropdownItems.country}-${dropdownItems.city}`,
                ptcpPeriodStart: '',
                ptcpPeriodEnd: '',
            };

            const response = await insertInternationalMeeting(meetingData);
            
            if (response.status === 200) {
                toast({
                    title: '성공',
                    description: response.result.resultMsg || '회의 정보가 등록되었습니다.',
                });
            }
        } catch (error) {
            console.error('회의 정보 등록 실패:', error);
            toast({
                title: '오류',
                description: '회의 정보 등록 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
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
