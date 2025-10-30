import { useState, useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import LoadingDialog from '@/components/common/form/Loading';
import { useDomesticMeetingDetail, useUpdateDomesticMeeting } from '../../hooks/useDomesticConference';

interface Props {
    isCreate: boolean;
    no?: string;
}

interface DropdownItemType {
    committee_type: string;
    specialized_committee_type: string;
    wg: string;
    conference_type: string;
    state: string;
}

const DomesticConferenceDetailInfo = ({ isCreate, no }: Props) => {
    const { data: detailData, isLoading } = useDomesticMeetingDetail(no, !isCreate);
    const { mutate: updateMeeting, isPending: isUpdating } = useUpdateDomesticMeeting();
    
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committee_type: '선택',
        specialized_committee_type: '선택',
        wg: '선택',
        conference_type: '선택',
        state: '선택',
    });

    const [formValues, setFormValues] = useState({
        confName: '',
        confPlace: '',
        ptcpCount: '',
    });

    // 상세 데이터 로드 시 폼에 채우기
    useEffect(() => {
        if (detailData && !isCreate) {
            setDropdownItems({
                committee_type: detailData.cmtType || '선택',
                specialized_committee_type: detailData.cmtName || '선택',
                wg: '선택', // WG 정보는 API 응답에 없음
                conference_type: getConfTypeName(detailData.confType) || '선택',
                state: detailData.useAt === 'Y' ? '사용' : '미사용',
            });
            
            setFormValues({
                confName: detailData.confName || '',
                confPlace: detailData.confPlace || '',
                ptcpCount: detailData.ptcpCount?.toString() || '',
            });
        }
    }, [detailData, isCreate]);

    const getConfTypeName = (confType: string | undefined) => {
        if (!confType) return '선택';
        switch (confType) {
            case 'A': return '대면';
            case 'B': return '원격';
            case 'C': return '서면';
            default: return confType;
        }
    };

    const getConfTypeCode = (confTypeName: string) => {
        switch (confTypeName) {
            case '대면': return 'A';
            case '원격': return 'B';
            case '서면': return 'C';
            default: return confTypeName;
        }
    };

    // 폼 제출 핸들러
    const handleSubmit = () => {
        if (!confirm('수정하시겠습니까?')) {
            return;
        }

        const params = {
            no: Number(no),
            cmtType: dropdownItems.committee_type !== '선택' ? dropdownItems.committee_type : undefined,
            cmtName: dropdownItems.specialized_committee_type !== '선택' ? dropdownItems.specialized_committee_type : undefined,
            confName: formValues.confName,
            confType: getConfTypeCode(dropdownItems.conference_type),
            confPlace: formValues.confPlace,
            ptcpCount: formValues.ptcpCount ? Number(formValues.ptcpCount) : undefined,
            useAt: dropdownItems.state === '사용' ? 'Y' : 'N',
        };

        updateMeeting(params);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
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
                    <Input 
                        name="conferenceName" 
                        placeholder="회의명 입력란입니다." 
                        className="w-[520px]"
                        value={formValues.confName}
                        onChange={(e) => setFormValues({ ...formValues, confName: e.target.value })}
                    />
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
                        <FormInputCalendar 
                            name="conferenceDateFront" 
                            width="w-[250px]"
                            value={detailData?.confPeriodStart ? new Date(detailData.confPeriodStart) : undefined}
                        />
                        ~
                        <FormInputCalendar 
                            name="conferenceDateBack" 
                            width="w-[250px]"
                            value={detailData?.confPeriodEnd ? new Date(detailData.confPeriodEnd) : undefined}
                        />
                    </div>
                </FormField>
                <FormField label="회의장소">
                    <Input 
                        name="conferencePlace" 
                        placeholder="회의장소 입력란입니다." 
                        className="w-[520px]"
                        value={formValues.confPlace}
                        onChange={(e) => setFormValues({ ...formValues, confPlace: e.target.value })}
                    />
                </FormField>
                <FormField label="총 참여인원">
                    <Input 
                        name="totalParticipants" 
                        placeholder="총 참여인원 입력란입니다." 
                        className="w-[520px]"
                        value={formValues.ptcpCount}
                        onChange={(e) => setFormValues({ ...formValues, ptcpCount: e.target.value })}
                    />
                </FormField>
                <FormField label="참여 및 기고서 마감일">
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar 
                            name="reportDeadlineFront" 
                            width="w-[250px]"
                            value={detailData?.ptcpTerm ? new Date(detailData.ptcpTerm) : undefined}
                        />
                        ~
                        <FormInputCalendar 
                            name="reportDeadlineBack" 
                            width="w-[250px]"
                            value={detailData?.ctbTerm ? new Date(detailData.ctbTerm) : undefined}
                        />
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
                    <Input 
                        name="registrationDate" 
                        placeholder="YYYY-MM-DD HH:MM:SS" 
                        className="w-[520px]"
                        value={detailData?.regDate || ''}
                        disabled
                    />
                </FormField>
            </div>

            <BottomSection isCreate={isCreate} onSubmit={handleSubmit} isLoading={isUpdating} />
        </>
    );
};

export default DomesticConferenceDetailInfo;
