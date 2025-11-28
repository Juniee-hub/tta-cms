import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import dayjs from 'dayjs';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { INTERNATIONAL_CONFERENCE } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { insertInternationalMeeting, InternationalMeeting } from '@/services/iso';
import { useToast } from '@/hooks/use-toast';
import { useIsoCmsCommonApi } from '@/components/new_cms_page/iso/common/api';

interface Props {
    isCreate: boolean;
}

interface DropdownItemType {
    committee_type: string;
    specialized_committee_type: string;
    conference_type: string;
    wg: string;
    country: string;
    city: string;
    is_representative: string;
    hod: string;
    state: string;
}

const DEFAULT_SELECT = '선택';
const COMMITTEE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_SELECT]: '',
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};
const STATE_LABEL_TO_VALUE: Record<string, string> = {
    사용: 'Y',
    미사용: 'N',
};
const CONF_TYPE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_SELECT]: '',
    대면: 'A',
    원격: 'B',
    서면: 'C',
};
const CONFERENCE_TYPE_ITEMS = [DEFAULT_SELECT, '대면', '원격', '서면'];
const COMMITTEE_ITEMS = [DEFAULT_SELECT, ...INTERNATIONAL_CONFERENCE.COMMITTEE_TYPE.filter((item) => item !== '전체')];
const COUNTRY_ITEMS = [DEFAULT_SELECT, ...INTERNATIONAL_CONFERENCE.COUNTRY];
const CITY_ITEMS = [DEFAULT_SELECT, ...INTERNATIONAL_CONFERENCE.CITY];
const REPRESENTATIVE_ITEMS = [DEFAULT_SELECT, ...INTERNATIONAL_CONFERENCE.IS_REPRESENTATIVE];
const HOD_ITEMS = [DEFAULT_SELECT, ...INTERNATIONAL_CONFERENCE.HOD];
const WG_ITEMS = [DEFAULT_SELECT, ...INTERNATIONAL_CONFERENCE.WG];
const formatDateTime = (value: Date | null) => (value ? dayjs(value).format('YYYY-MM-DD HH:mm') : undefined);

const InternationalConferenceDetailInfo = ({ isCreate }: Props) => {
    const pathname = usePathname();
    const { toast } = useToast();
    const { getCommitteeList } = useIsoCmsCommonApi();

    // URL에서 meetingNo 가져오기 (수정 모드일 때)
    const pathParts = pathname?.split('/') || [];
    const meetingNo = pathParts[pathParts.length - 1];
    const meetingId = meetingNo && meetingNo !== 'create' ? Number(meetingNo) : undefined;

    const [isLoading, setIsLoading] = useState(false);
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committee_type: DEFAULT_SELECT,
        specialized_committee_type: DEFAULT_SELECT,
        conference_type: DEFAULT_SELECT,
        wg: DEFAULT_SELECT,
        country: DEFAULT_SELECT,
        city: DEFAULT_SELECT,
        is_representative: DEFAULT_SELECT,
        hod: DEFAULT_SELECT,
        state: '사용',
    });
    const [confName, setConfName] = useState('');
    const [totalParticipants, setTotalParticipants] = useState('');
    const [confPeriodStart, setConfPeriodStart] = useState<Date | null>(null);
    const [confPeriodEnd, setConfPeriodEnd] = useState<Date | null>(null);
    const [registrationDate, setRegistrationDate] = useState<string>('');
    const [specializedOptions, setSpecializedOptions] = useState<{ id: number; label: string }[]>([]);
    const specializedDropdownItems = useMemo(
        () => [DEFAULT_SELECT, ...specializedOptions.map((item) => item.label)],
        [specializedOptions]
    );
    const [selectedCommitteeId, setSelectedCommitteeId] = useState<number | undefined>(undefined);
    const [isCommitteeLoading, setIsCommitteeLoading] = useState(false);

    useEffect(() => {
        if (isCreate) {
            setRegistrationDate(dayjs().format('YYYY-MM-DD HH:mm:ss'));
        } else {
            setRegistrationDate('');
        }
    }, [isCreate]);

    useEffect(() => {
        const committeeCode = COMMITTEE_LABEL_TO_VALUE[dropdownItems.committee_type];
        if (!committeeCode) {
            setSpecializedOptions([]);
            setSelectedCommitteeId(undefined);
            return;
        }

        let ignore = false;
        const fetchCommittee = async () => {
            setIsCommitteeLoading(true);
            try {
                const { list } = await getCommitteeList({
                    cmtType: committeeCode,
                    page: 0,
                    size: 200,
                });

                if (ignore) {
                    return;
                }

                const options = list
                    .filter((item) => item.cmtName)
                    .map((item) => ({
                        id: item.no ?? 0,
                        label: item.cmtName ?? '',
                    }));

                setSpecializedOptions(options);
            } catch (error) {
                if (!ignore) {
                    console.error('전문위원회 목록 조회 실패:', error);
                    setSpecializedOptions([]);
                }
            } finally {
                if (!ignore) {
                    setIsCommitteeLoading(false);
                }
            }
        };

        fetchCommittee();

        return () => {
            ignore = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dropdownItems.committee_type]);

    useEffect(() => {
        if (dropdownItems.specialized_committee_type === DEFAULT_SELECT) {
            setSelectedCommitteeId(undefined);
            return;
        }

        const selected = specializedOptions.find((option) => option.label === dropdownItems.specialized_committee_type);
        setSelectedCommitteeId(selected?.id);
    }, [dropdownItems.specialized_committee_type, specializedOptions]);

    const handleSubmit = async () => {
        const committeeCode = COMMITTEE_LABEL_TO_VALUE[dropdownItems.committee_type];
        const confTypeCode = CONF_TYPE_LABEL_TO_VALUE[dropdownItems.conference_type];
        const stateCode = STATE_LABEL_TO_VALUE[dropdownItems.state] ?? 'Y';
        const sanitizedName = confName.trim();

        if (!committeeCode) {
            alert('위원회 구분을 선택해주세요.');
            return;
        }

        if (!selectedCommitteeId) {
            alert('전문위원회를 선택해주세요.');
            return;
        }

        if (!sanitizedName) {
            alert('회의명을 입력해주세요.');
            return;
        }

        if (!confTypeCode) {
            alert('회의 형태를 선택해주세요.');
            return;
        }

        if (!confPeriodStart || !confPeriodEnd) {
            alert('회의 기간을 모두 선택해주세요.');
            return;
        }

        const confPeriodStartFormatted = formatDateTime(confPeriodStart);
        const confPeriodEndFormatted = formatDateTime(confPeriodEnd);
        if (!confPeriodStartFormatted || !confPeriodEndFormatted) {
            alert('회의 기간을 다시 선택해주세요.');
            return;
        }

        const confArea = [dropdownItems.country, dropdownItems.city]
            .filter((value) => value !== DEFAULT_SELECT && value.trim() !== '')
            .join(' ');

        const payload: InternationalMeeting = {
            ...(meetingId && { no: meetingId }), // 수정 모드일 때만 no 포함
            useAt: stateCode,
            tbExpCmtRef: selectedCommitteeId,
            confName: sanitizedName,
            confPeriodStart: confPeriodStartFormatted,
            confPeriodEnd: confPeriodEndFormatted,
            confType: confTypeCode,
            confAreaRef: confArea || undefined,
            // ptcpPeriodStart와 ptcpPeriodEnd는 값이 있을 때만 포함 (현재는 UI에 입력 필드가 없으므로 제외)
        };

        setIsLoading(true);
        try {
            const response = await insertInternationalMeeting(payload);
            toast({
                title: '성공',
                description: response.result?.resultMsg ?? '회의 정보가 등록되었습니다.',
            });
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
            <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="위원회 구분">
                    <Dropdown
                        label="위원회 구분"
                        items={COMMITTEE_ITEMS}
                        currentValue={dropdownItems.committee_type}
                        onChangeValue={(value) =>
                            setDropdownItems((prev) => ({
                                ...prev,
                                committee_type: value,
                                specialized_committee_type: DEFAULT_SELECT,
                            }))
                        }
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="전문위원회">
                    <Dropdown
                        label={isCommitteeLoading ? '전문위원회(로딩 중)' : '전문위원회'}
                        items={specializedDropdownItems}
                        currentValue={dropdownItems.specialized_committee_type}
                        onChangeValue={(value) =>
                            setDropdownItems((prev) => ({ ...prev, specialized_committee_type: value }))
                        }
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의 형태">
                    <Dropdown
                        label="회의 형태"
                        items={CONFERENCE_TYPE_ITEMS}
                        currentValue={dropdownItems.conference_type}
                        onChangeValue={(value) =>
                            setDropdownItems((prev) => ({ ...prev, conference_type: value }))
                        }
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="WG 그룹">
                    <Dropdown
                        label="WG 그룹"
                        items={WG_ITEMS}
                        currentValue={dropdownItems.wg}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, wg: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의명">
                    <Input
                        name="conferenceName"
                        placeholder="회의명 입력란입니다."
                        className="w-[520px]"
                        value={confName}
                        onChange={(e) => setConfName(e.target.value)}
                    />
                </FormField>
                <FormField label="회의 기간">
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar
                            name="conferenceDateFront"
                            width="w-[250px]"
                            value={confPeriodStart}
                            onChange={setConfPeriodStart}
                        />
                        ~
                        <FormInputCalendar
                            name="conferenceDateBack"
                            width="w-[250px]"
                            value={confPeriodEnd}
                            onChange={setConfPeriodEnd}
                        />
                    </div>
                </FormField>
                <FormField label="회의 장소(국가)">
                    <Dropdown
                        label="회의 장소(국가)"
                        items={COUNTRY_ITEMS}
                        currentValue={dropdownItems.country}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, country: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의 장소(도시)">
                    <Dropdown
                        label="회의 장소(도시)"
                        items={CITY_ITEMS}
                        currentValue={dropdownItems.city}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, city: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="총 참여인원">
                    <Input
                        name="totalParticipants"
                        placeholder="총 참여인원 입력란입니다."
                        className="w-[520px]"
                        value={totalParticipants}
                        onChange={(e) => setTotalParticipants(e.target.value)}
                    />
                </FormField>
                <FormField label="대표단 구성">
                    <Dropdown
                        label="대표단 구성"
                        items={REPRESENTATIVE_ITEMS}
                        currentValue={dropdownItems.is_representative}
                        onChangeValue={(value) =>
                            setDropdownItems((prev) => ({ ...prev, is_representative: value }))
                        }
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="HoD">
                    <Dropdown
                        label="HoD"
                        items={HOD_ITEMS}
                        currentValue={dropdownItems.hod}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, hod: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="사용여부">
                    <Dropdown
                        label="사용여부"
                        items={['사용', '미사용']}
                        currentValue={dropdownItems.state}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, state: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="등록일">
                    <Input name="registrationDate" value={registrationDate || '-'} disabled className="w-[520px]" />
                </FormField>
            </div>

            <BottomSection isCreate={isCreate} onSubmit={handleSubmit} isLoading={isLoading} />
        </>
    );
};

export default InternationalConferenceDetailInfo;
