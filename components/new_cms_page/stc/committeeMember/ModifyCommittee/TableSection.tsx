'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import Textarea from '@/components/ui/new-cms/Textarea';
import Label from '@/components/new_cms/common/form/Label';
import RowContainer from '@/components/new_cms/stc/table/content/RowContainer';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';
import SearchCommitteeNameModal from '@/components/new_cms/stc/modal/SearchCommitteeNameModal';
import SearchRelatedCommitteeModal from '@/components/new_cms/stc/modal/SearchRelatedCommitteeModal';
import SearchCommitteeRepresentativeModal from '@/components/new_cms/stc/modal/SearchCommitteeRepresentativeModal';
import ManageCommitteeHistoryModal from '@/components/new_cms/stc/modal/ManageCommitteeHistoryModal';
import Checkbox from '@/components/new_cms/common/form/Checkbox';

const NormalTable = () => {
    const [highCode, setHighCode] = useState(`PG000`);
    const [code, setCode] = useState(`WG0000`);
    const [committeeName, setCommitteeName] = useState('전달망 트래픽 볼륨 예측');
    const [committeeNameEng, setCommitteeNameEng] = useState('Transport Network Traffic Volume Predition');
    const [level, setLevel] = useState(`위원회`);
    const TITLE = `일반사항`;
    const styles = { title: `text-[17px] font-medium` };
    const DROPDOWN_ITEMS = [`위원회`, `기술위원회`, `연구반`, '전담팀'];
    const [committeeFieldKor, setCommitteeFieldKor] = useState(
        `- AI/ML 혹은 전통적 분석 방법을 사용하여 전달망 트래픽을 예측하기 위한 일련의 국내 표준 제안 및 개발\n- 전달망 트래픽을 예측하기 위한 인터페이스(모델링) 표준화\n- 전달망 트래픽을 예측하기 위한 요구사항, 구조 표준화`
    );

    const initialRelatedCommitteeName = { '1': `PG000`, '2': ``, '3': ``, '4': ``, '5': `` };
    const [relatedCommitteeName, setRelatedCommitteeName] = useState(initialRelatedCommitteeName);
    const initialModalState = {
        searchCommitteeName: false,
        searchRelatedCommittee: false,
        searchCommitteeRepresentative: false,
        manageCommitteeHistory: false,
    };
    const [isModalOpen, setIsModalOpen] = useState(initialModalState);

    const initialRepresentatives = { '1': '홍길동', '2': '', '3': '' };
    const [representatives, setRepresentatives] = useState(initialRepresentatives);
    const [allowDate, setAllowDate] = useState('YYYY-MM-DD');
    const [allowMeetingName, setAllowMeetingName] = useState('TC2 제00차\n정기회의, 과제');
    const [proposalName, setProposalName] = useState(`홍길동(ETRI)`);
    const [activeRepKey, setActiveRepKey] = useState<string | null>(null);

    function handleChangeRepresentatives(key: string, representative: string) {
        setRepresentatives((prev) => ({ ...prev, [key]: representative }));
    }
    function handleRelatedCommitteeName(key: string, name: string) {
        setRelatedCommitteeName((prev) => ({ ...prev, [key]: name }));
    }
    function handleRelatedCommitteeNames(names: string[]) {
        setRelatedCommitteeName((prev) => {
            const updated = { ...prev };
            let nameIndex = 0;

            for (const key of Object.keys(updated)) {
                if (updated[key] === '' && nameIndex < names.length) {
                    updated[key] = names[nameIndex];
                    nameIndex++;
                }
            }

            return updated;
        });
    }
    function handleDropdownLabel(label: string, value: string) {
        return value === `` ? label : value;
    }

    function handleRegisterNew() {
        if (window.confirm('입력하시겠습니까?')) {
            //TODO: 작성 내용 저장 이벤트 추가
        }
    }

    function handleModalOpen(key: string, value: boolean) {
        setIsModalOpen(() => ({ ...initialModalState, [key]: value }));
    }
    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `상위워원회코드`, className: `font-semibold` },
            content: <Input name="상위워원회코드" value={highCode} onChange={(e) => setHighCode(e.currentTarget.value)} />,
        },
        [
            {
                title: { width: 'w-[210px]', title: `위원회코드`, className: `font-semibold` },
                content: <Input name="위원회코드" value={code} onChange={(e) => setCode(e.currentTarget.value)} />,
            },
            {
                title: {
                    width: 'w-[210px]',
                    title: `조직레벨`,
                    className: `font-semibold`,
                    children: <Dropdown className="w-[110px]" items={DROPDOWN_ITEMS} currentValue={level} label={handleDropdownLabel(`선택`, level)} onChangeValue={(value) => setLevel(value)} />,
                },
                content: <Input name="조직레벨" />,
            },
        ],
        {
            title: { width: 'w-[210px]', title: `위원회명`, className: `font-semibold` },
            content: <Input name="위원회명" value={committeeName} onChange={(e) => setCommitteeName(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `영문 위원회명`, className: `font-semibold` },
            content: <Input name="영문 위원회명" value={committeeNameEng} onChange={(e) => setCommitteeNameEng(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `관련 위원회명`, className: `font-semibold` },
            content: (
                <div className="flex items-center gap-[12px]">
                    {Object.entries(relatedCommitteeName).map(([k, v], idx) => (
                        <Input key={'관련 위원회명-' + idx} name={'관련 위원회명-' + idx} className="w-[128px]" value={v} onChange={(e) => handleRelatedCommitteeName(k, e.currentTarget.value)} />
                    ))}
                    <Button width="w-[86px]" className="h-[44px]" variant="navy" onClick={() => handleModalOpen('searchCommitteeName', true)}>
                        검색
                    </Button>
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `관련 표준기구`, className: `font-semibold` },
            content: <Textarea name="관련 표준기구" className="h-[100px]" />,
        },
        {
            title: { width: 'w-[210px]', title: `관련 포럼`, className: `font-semibold` },
            content: <Textarea name="관련 포럼" className="h-[100px]" />,
        },
        [
            {
                title: { width: 'w-[210px]', title: `위원회담당자명`, className: `font-semibold` },
                content: (
                    <>
                        {Object.entries(representatives).map(([key, value], idx) => (
                            <RowContainer className="flex gap-[12px]" key={'위원회담당자명-' + key} noBorder={idx === 2 && true}>
                                <Input name={'위원회담당자명-' + key} value={value} className="w-[180px]" onChange={(e) => handleChangeRepresentatives(key, e.currentTarget.value)} />
                                <Button
                                    width="w-[86px]"
                                    className="h-[44px]"
                                    variant="navy"
                                    fontWeight="bold"
                                    onClick={() => {
                                        setActiveRepKey(key);
                                        handleModalOpen('searchCommitteeRepresentative', true);
                                    }}
                                >
                                    검색
                                </Button>
                            </RowContainer>
                        ))}
                    </>
                ),
            },
            {
                title: {
                    width: 'w-[210px]',
                    title: `활동게시`,
                    className: `font-semibold`,
                },
                content: (
                    <>
                        <RowContainer className="items-center gap-[12px]">
                            <Label text="신청승인일" className="whitespace-nowrap" />
                            <Input name="신청승인일" className="w-[201px]" value={allowDate} onChange={(e) => setAllowDate(e.currentTarget.value)} />
                        </RowContainer>
                        <RowContainer className="items-center gap-[12px]">
                            <Label text="승인회의명" className="whitespace-nowrap" />
                            <Textarea name="승인회의명" className="w-[201px]" value={allowMeetingName} onChange={(e) => setAllowMeetingName(e.currentTarget.value)} />
                        </RowContainer>
                        <RowContainer className="items-center gap-[12px]" noBorder={true}>
                            <Label text="신설제안자" className="whitespace-nowrap" />
                            <Input name="신설제안자" className="w-[201px]" value={proposalName} onChange={(e) => setProposalName(e.currentTarget.value)} />
                        </RowContainer>
                    </>
                ),
            },
        ],
        [
            [
                {
                    isCol: true,
                    title: {
                        width: 'w-[210px]',
                        title: `활동종료`,
                        className: `font-semibold h-[96px]`,
                        innerClassName: `items-center`,
                    },
                    content: (
                        <>
                            <RadioInput
                                name="활동종료"
                                options={[
                                    { value: '활동중', label: '활동중' },
                                    { value: '활동중단', label: '활동중단' },
                                ]}
                                defaultValue="활동중"
                            />
                        </>
                    ),
                },
                { isCol: true, title: { width: 'w-[210px]', title: `활동중단 사유`, className: `font-semibold` }, content: <Textarea name="활동중단 사유" className="h-[76px] w-[278px]" /> },
            ],
            {
                title: {
                    width: 'w-[210px]',
                    title: `활동종료`,
                    className: `font-semibold`,
                },
                content: (
                    <>
                        <RowContainer className="items-center gap-[12px]">
                            <Label text="폐지승인일" className="whitespace-nowrap" />
                            <Input name="폐지승인일" className="w-[201px]" />
                        </RowContainer>
                        <RowContainer className="items-center gap-[12px]">
                            <Label text="승인회의명" className="whitespace-nowrap" />
                            <Textarea name="승인회의명" className="w-[201px]" height="h-[44px]" />
                        </RowContainer>
                        <RowContainer className="items-center gap-[12px]" noBorder={true}>
                            <Label text="폐지사유" className="whitespace-nowrap" width="w-[65px]" />
                            <Input name="폐지사유" className="w-[201px]" />
                        </RowContainer>
                    </>
                ),
            },
        ],
        {
            title: { width: 'w-[210px]', title: `위원회활동분야(한글)`, className: `font-semibold` },
            content: <Textarea name="위원회활동분야(한글)" className="h-[100px]" value={committeeFieldKor} onChange={(e) => setCommitteeFieldKor(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회활동분야(영문)`, className: `font-semibold` },
            content: <Textarea name="위원회활동분야(영문)" className="h-[100px]" />,
        },
    ];

    function handleModify() {
        if (window.confirm('수정하시겠습니까?')) {
            //TODO: 선택 시 위원회 정보 저장
        }
    }
    function handleDelete() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 선택 시 위원회 정보 삭제
        }
    }
    return (
        <>
            <div>
                <SectionTitle
                    className={cn(styles.title)}
                    button={
                        <div className="flex gap-[12px]">
                            <Button width="w-[108px]" className="h-[44px]" variant="default" fontWeight="bold">
                                도움말
                            </Button>
                            <Button width="w-[108px]" className="h-[44px]" variant="red" fontWeight="bold" onClick={handleDelete}>
                                삭제
                            </Button>
                            <Button width="w-[160px]" className="h-[44px]" variant="deepBlue" fontWeight="bold" onClick={() => handleModalOpen('manageCommitteeHistory', true)}>
                                위원회활동이력관리
                            </Button>
                            <Button width="w-[108px]" className="h-[44px]" variant="navy" fontWeight="bold" onClick={handleModify}>
                                수정
                            </Button>
                        </div>
                    }
                >
                    {TITLE}
                </SectionTitle>
                <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" />
            </div>
            {isModalOpen.searchCommitteeName && (
                <SearchCommitteeNameModal
                    onClose={() => {
                        handleModalOpen('searchCommitteeName', false);
                    }}
                    onSearch={() => {
                        handleModalOpen('searchRelatedCommittee', true);
                    }}
                />
            )}
            {isModalOpen.searchRelatedCommittee && (
                <SearchRelatedCommitteeModal
                    onBack={() => {
                        handleModalOpen('searchCommitteeName', true);
                    }}
                    onSave={(names: string[]) => {
                        handleRelatedCommitteeNames(names);
                        handleModalOpen('searchRelatedCommittee', false);
                    }}
                    onClose={() => {
                        handleModalOpen('searchRelatedCommittee', false);
                    }}
                />
            )}
            {isModalOpen.searchCommitteeRepresentative && (
                <SearchCommitteeRepresentativeModal
                    targetKey={activeRepKey}
                    onClose={() => {
                        handleModalOpen('searchCommitteeRepresentative', false);
                        setActiveRepKey(null);
                    }}
                    onSelect={(representative: string) => {
                        if (!activeRepKey) return;
                        handleChangeRepresentatives(activeRepKey, representative);
                        handleModalOpen('searchCommitteeRepresentative', false);
                        setActiveRepKey(null);
                    }}
                />
            )}
            {isModalOpen.manageCommitteeHistory && (
                <ManageCommitteeHistoryModal
                    onBack={() => {
                        handleModalOpen('manageCommitteeHistory', false);
                    }}
                    onClose={() => {
                        handleModalOpen('manageCommitteeHistory', false);
                    }}
                />
            )}
        </>
    );
};
const TcTable = () => {
    const TITLE = `아래는 기술위원회(TC)에만 해당`;
    const styles = { title: `text-[17px] font-medium`, buttonCtn: `flex justify-end mt-[34px] gap-[12px]` };

    function handleRegisterNew() {
        if (window.confirm('입력하시겠습니까?')) {
            //TODO: 작성 내용 저장 이벤트 추가
        }
    }

    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `위원회 소개`, className: `font-semibold` },
            content: <Textarea name="위원회 소개" className="h-[100px]" />,
        },
        {
            title: { width: 'w-[210px]', title: `의장 인사말`, className: `font-semibold` },
            content: <Textarea name="의장 인사말" className="h-[100px]" />,
        },

        {
            title: { width: 'w-[210px]', title: `의장 사진 파일첨부`, className: `font-semibold` },
            content: <SingleFileInput height="h-[44px]" />,
        },
        {
            title: { width: 'w-[210px]', title: `이력여부`, className: `font-semibold` },
            content: (
                <div className="flex w-full items-center gap-[10px]">
                    <Checkbox />
                    <Label text="변경사유 :" className="whitespace-nowrap" />
                    <Input name="이력여부" className="w-[686px]" />
                </div>
            ),
        },
    ];
    return (
        <div>
            <SectionTitle className={cn(styles.title)}>{TITLE}</SectionTitle>
            <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" />
            <div className={cn(styles.buttonCtn)}>
                <Button width="w-[120px]" className="h-[44px]" variant="red" onClick={handleRegisterNew} fontWeight="bold">
                    삭제
                </Button>
                <Button width="w-[120px]" className="h-[44px]" variant="navy" onClick={handleRegisterNew} fontWeight="bold">
                    수정
                </Button>
            </div>
        </div>
    );
};

export default function TableSection() {
    const styles = { ctn: `flex flex-col gap-2.5 grow bg-white p-5 rounded-[10px] border border-solid border-[#f4f5f6] shadow-lg` };
    const TITLE = `위원회 관리(수정)`;
    return (
        <>
            <div className={cn(styles.ctn)}>
                <SectionTitle isBorder={false}>{TITLE}</SectionTitle>
                <NormalTable />
                <TcTable />
            </div>
        </>
    );
}
