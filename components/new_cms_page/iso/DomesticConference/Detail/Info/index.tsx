import { useState, useEffect, useMemo } from 'react';
import dayjs from 'dayjs';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';
import BottomSection from './BottomSection';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import LoadingDialog from '@/components/common/form/Loading';
import { useDomesticMeetingDetail, useUpdateDomesticMeeting } from '../../hooks/useDomesticConference';
import { UpdateDomesticMeetingParams } from '../../api/domesticConference';
import { useIsoCmsCommonApi } from '@/components/new_cms_page/iso/common/api';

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

const DEFAULT_SELECT = '선택';
const COMMITTEE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_SELECT]: '',
    전체: '',
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};
const COMMITTEE_VALUE_TO_LABEL = Object.entries(COMMITTEE_LABEL_TO_VALUE).reduce<Record<string, string>>((acc, [label, value]) => {
    if (value && !acc[value]) {
        acc[value] = label;
    }
    return acc;
}, {});
const STATE_LABEL_TO_VALUE: Record<string, string> = {
    사용: 'Y',
    미사용: 'N',
};
const STATE_VALUE_TO_LABEL: Record<string, string> = {
    Y: '사용',
    N: '미사용',
};
const CONF_TYPE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_SELECT]: '',
    대면: 'A',
    원격: 'B',
    서면: 'C',
};
const CONF_TYPE_VALUE_TO_LABEL: Record<string, string> = {
    A: '대면',
    B: '원격',
    C: '서면',
};

const COMMITTEE_ITEMS = [DEFAULT_SELECT, ...DOMESTIC_CONFERENCE.COMMITTEE_TYPE.filter((item) => item !== '전체')];
const SPECIALIZED_COMMITTEE_ITEMS = [
    DEFAULT_SELECT,
    ...DOMESTIC_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE.filter((item) => item !== '전체'),
];
const WG_ITEMS = [DEFAULT_SELECT, ...DOMESTIC_CONFERENCE.WG];
const CONFERENCE_TYPE_ITEMS = [DEFAULT_SELECT, ...DOMESTIC_CONFERENCE.CONFERENCE_TYPE];

const formatDateForApi = (value: Date | null) => (value ? dayjs(value).format('YYYY-MM-DD HH:mm') : undefined);

const DomesticConferenceDetailInfo = ({ isCreate, no }: Props) => {
    const { data: detailData, isLoading } = useDomesticMeetingDetail(no, !isCreate);
    const { mutate: updateMeeting, isPending: isUpdating } = useUpdateDomesticMeeting();
    const { getCommitteeList } = useIsoCmsCommonApi();

    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        committee_type: DEFAULT_SELECT,
        specialized_committee_type: DEFAULT_SELECT,
        wg: DEFAULT_SELECT,
        conference_type: DEFAULT_SELECT,
        state: '사용',
    });
    const [specializedCommitteeOptions, setSpecializedCommitteeOptions] = useState<{ id: number; label: string }[]>([]);
    const [selectedCommitteeId, setSelectedCommitteeId] = useState<number | undefined>(undefined);
    const [isCommitteeLoading, setIsCommitteeLoading] = useState(false);

    const [formValues, setFormValues] = useState({
        confName: '',
        confPlace: '',
        ptcpCount: '',
    });
    const specializedDropdownItems = useMemo(
        () => [DEFAULT_SELECT, ...specializedCommitteeOptions.map((item) => item.label)],
        [specializedCommitteeOptions]
    );

    const [regDate, setRegDate] = useState('');
    const [confPeriodStart, setConfPeriodStart] = useState<Date | null>(null);
    const [confPeriodEnd, setConfPeriodEnd] = useState<Date | null>(null);
    const [ptcpTermDate, setPtcpTermDate] = useState<Date | null>(null);
    const [ctbTermDate, setCtbTermDate] = useState<Date | null>(null);

    const formatDateTime = useMemo(() => {
        const pad = (value: number) => value.toString().padStart(2, '0');
        return (date: Date) => {
            const year = date.getFullYear();
            const month = pad(date.getMonth() + 1);
            const day = pad(date.getDate());
            const hours = pad(date.getHours());
            const minutes = pad(date.getMinutes());
            const seconds = pad(date.getSeconds());
            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        };
    }, []);

    useEffect(() => {
        if (detailData && !isCreate) {
            setDropdownItems({
                committee_type: COMMITTEE_VALUE_TO_LABEL[detailData.cmtType ?? ''] ?? detailData.cmtType ?? DEFAULT_SELECT,
                specialized_committee_type: detailData.cmtName || DEFAULT_SELECT,
                wg: DEFAULT_SELECT,
                conference_type: detailData.confType ? CONF_TYPE_VALUE_TO_LABEL[detailData.confType] ?? DEFAULT_SELECT : DEFAULT_SELECT,
                state: STATE_VALUE_TO_LABEL[detailData.useAt ?? ''] ?? '사용',
            });
            setFormValues({
                confName: detailData.confName || '',
                confPlace: detailData.confPlace || '',
                ptcpCount: detailData.ptcpCount?.toString() || '',
            });
            setRegDate(detailData.regDate || '');
            setConfPeriodStart(detailData.confPeriodStart ? new Date(detailData.confPeriodStart) : null);
            setConfPeriodEnd(detailData.confPeriodEnd ? new Date(detailData.confPeriodEnd) : null);
            setPtcpTermDate(detailData.ptcpTerm ? new Date(detailData.ptcpTerm) : null);
            setCtbTermDate(detailData.ctbTerm ? new Date(detailData.ctbTerm) : null);
        } else if (isCreate) {
            setDropdownItems({
                committee_type: DEFAULT_SELECT,
                specialized_committee_type: DEFAULT_SELECT,
                wg: DEFAULT_SELECT,
                conference_type: DEFAULT_SELECT,
                state: '사용',
            });
            setRegDate(formatDateTime(new Date()));
            setConfPeriodStart(null);
            setConfPeriodEnd(null);
            setPtcpTermDate(null);
            setCtbTermDate(null);
        }
    }, [detailData, isCreate, formatDateTime]);

    useEffect(() => {
        const committeeLabel = dropdownItems.committee_type;
        const committeeCode = COMMITTEE_LABEL_TO_VALUE[committeeLabel];

        if (!committeeCode) {
            setSpecializedCommitteeOptions([]);
            setSelectedCommitteeId(undefined);
            return;
        }

        let ignore = false;

        const fetchCommittees = async () => {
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

                setSpecializedCommitteeOptions(options);
            } catch (error) {
                if (!ignore) {
                    console.error('전문위원회 목록 조회 실패:', error);
                    setSpecializedCommitteeOptions([]);
                }
            } finally {
                if (!ignore) {
                    setIsCommitteeLoading(false);
                }
            }
        };

        fetchCommittees();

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

        const matched = specializedCommitteeOptions.find(
            (option) => option.label === dropdownItems.specialized_committee_type
        );
        setSelectedCommitteeId(matched?.id);
    }, [dropdownItems.specialized_committee_type, specializedCommitteeOptions]);

    const getConfTypeCode = (confTypeName: string) => {
        const code = CONF_TYPE_LABEL_TO_VALUE[confTypeName];
        return code || undefined;
    };

    const handleSubmit = () => {
        const confirmMessage = isCreate ? '등록하시겠습니까?' : '수정하시겠습니까?';
        if (!confirm(confirmMessage)) {
            return;
        }

        const committeeCode = COMMITTEE_LABEL_TO_VALUE[dropdownItems.committee_type] || undefined;
        const confTypeCode = getConfTypeCode(dropdownItems.conference_type);
        const stateCode = STATE_LABEL_TO_VALUE[dropdownItems.state] ?? 'Y';
        const numericNo = no && !Number.isNaN(Number(no)) ? Number(no) : undefined;
        const sanitizedConfName = formValues.confName.trim();
        const sanitizedConfPlace = formValues.confPlace.trim();

        if (!committeeCode) {
            alert('위원회 구분을 선택해주세요.');
            return;
        }

        if (!sanitizedConfName) {
            alert('회의명을 입력해주세요.');
            return;
        }

        if (!selectedCommitteeId) {
            alert('전문위원회를 선택해주세요.');
            return;
        }

        if (!confPeriodStart || !confPeriodEnd) {
            alert('회의 일시를 모두 선택해주세요.');
            return;
        }

        if (!confTypeCode) {
            alert('회의 형태를 선택해주세요.');
            return;
        }

        // Swagger InsertDomesticMeetingReqDTO 기준으로 필수 필드 확인
        const confPeriodStartFormatted = formatDateForApi(confPeriodStart);
        const confPeriodEndFormatted = formatDateForApi(confPeriodEnd);

        if (!confPeriodStartFormatted || !confPeriodEndFormatted) {
            alert('회의 일시를 모두 선택해주세요.');
            return;
        }

        // Swagger DTO 기준 필수 필드: useAt, tbExpCmtRef, confName, confType, confPeriodStart, confPeriodEnd
        const params: UpdateDomesticMeetingParams = {
            useAt: stateCode, // 필수
            tbExpCmtRef: selectedCommitteeId!, // 필수 (이미 검증됨)
            confName: sanitizedConfName, // 필수 (이미 검증됨)
            confType: confTypeCode!, // 필수 (이미 검증됨)
            confPeriodStart: confPeriodStartFormatted, // 필수
            confPeriodEnd: confPeriodEndFormatted, // 필수
            // 선택적 필드
            cmtType: committeeCode,
            cmtName:
                dropdownItems.specialized_committee_type !== DEFAULT_SELECT
                    ? dropdownItems.specialized_committee_type
                    : undefined,
            confPlace: sanitizedConfPlace || undefined,
            ptcpCount: formValues.ptcpCount ? Number(formValues.ptcpCount) : undefined,
            ptcpPeriodStart: formatDateForApi(ptcpTermDate),
            ptcpPeriodEnd: formatDateForApi(ctbTermDate),
        };

        if (!isCreate && typeof numericNo === 'number') {
            params.no = numericNo;
        }

        // undefined와 빈 문자열 제거 (하지만 필수 필드는 유지)
        const sanitizedParams = Object.entries(params).reduce<UpdateDomesticMeetingParams>((acc, [key, value]) => {
            if (value !== undefined && value !== '') {
                acc[key as keyof UpdateDomesticMeetingParams] = value;
            }
            return acc;
        }, {} as UpdateDomesticMeetingParams);

        updateMeeting(sanitizedParams);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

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
                <FormField label="WG 구분">
                    <Dropdown
                        label="WG 구분"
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
                        value={formValues.confName}
                        onChange={(e) => setFormValues((prev) => ({ ...prev, confName: e.target.value }))}
                    />
                </FormField>
                <FormField label="회의 형태">
                    <Dropdown
                        label="회의 형태"
                        items={CONFERENCE_TYPE_ITEMS}
                        currentValue={dropdownItems.conference_type}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, conference_type: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="회의 일시">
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
                <FormField label="회의장소">
                    <Input
                        name="conferencePlace"
                        placeholder="회의장소 입력란입니다."
                        className="w-[520px]"
                        value={formValues.confPlace}
                        onChange={(e) => setFormValues((prev) => ({ ...prev, confPlace: e.target.value }))}
                    />
                </FormField>
                <FormField label="총 참여인원">
                    <Input
                        name="totalParticipants"
                        placeholder="총 참여인원 입력란입니다."
                        className="w-[520px]"
                        value={formValues.ptcpCount}
                        onChange={(e) => setFormValues((prev) => ({ ...prev, ptcpCount: e.target.value }))}
                    />
                </FormField>
                <FormField label="참여 및 기고서 마감일">
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar
                            name="reportDeadlineFront"
                            width="w-[250px]"
                            value={ptcpTermDate}
                            onChange={setPtcpTermDate}
                        />
                        ~
                        <FormInputCalendar
                            name="reportDeadlineBack"
                            width="w-[250px]"
                            value={ctbTermDate}
                            onChange={setCtbTermDate}
                        />
                    </div>
                </FormField>
                <FormField label="사용여부">
                    <Dropdown
                        label="사용여부"
                        items={DOMESTIC_CONFERENCE.STATE}
                        currentValue={dropdownItems.state}
                        onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, state: value }))}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="등록일">
                    <Input
                        name="registrationDate"
                        placeholder="YYYY-MM-DD HH:MM:SS"
                        className="w-[520px]"
                        value={regDate}
                        disabled
                    />
                </FormField>
            </div>

            <BottomSection isCreate={isCreate} onSubmit={handleSubmit} isLoading={isUpdating} />
        </>
    );
};

export default DomesticConferenceDetailInfo;
