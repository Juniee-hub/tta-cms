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
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';
import SearchCommitteeNameModal from '@/components/new_cms/stc/modal/SearchCommitteeNameModal';
import SearchRelatedCommitteeModal from '@/components/new_cms/stc/modal/SearchRelatedCommitteeModal';
import SearchCommitteeRepresentativeModal from '@/components/new_cms/stc/modal/SearchCommitteeRepresentativeModal';

const NormalTable = () => {
    const [level, setLevel] = useState(`위원회`);
    const TITLE = `일반사항`;
    const styles = { title: `text-[17px] font-medium` };
    const DROPDOWN_ITEMS = [`위원회`, `기술위원회`, `연구반`, '전담팀'];

    const initialRelatedCommitteeName = { '1': ``, '2': ``, '3': ``, '4': ``, '5': `` };
    const [relatedCommitteeName, setRelatedCommitteeName] = useState(initialRelatedCommitteeName);
    const initialModalState = {
        searchCommitteeName: false,
        searchRelatedCommittee: false,
        searchCommitteeRepresentative: false,
    };
    const [isModalOpen, setIsModalOpen] = useState(initialModalState);

    const initialRepresentatives = { '1': '', '2': '', '3': '' };
    const [representatives, setRepresentatives] = useState(initialRepresentatives);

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
            content: <Input name="상위워원회코드" />,
        },
        [
            {
                title: { width: 'w-[210px]', title: `위원회코드`, className: `font-semibold` },
                content: <Input name="위원회코드" />,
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
            content: <Input name="위원회명" />,
        },
        {
            title: { width: 'w-[210px]', title: `영문 위원회명`, className: `font-semibold` },
            content: <Input name="영문 위원회명" />,
        },
        {
            title: { width: 'w-[210px]', title: `관련 위원회명`, className: `font-semibold` },
            content: (
                <div className="flex items-center gap-[12px]">
                    {Object.entries(relatedCommitteeName).map(([k, v], idx) => (
                        <Input key={'관련 위원회명-' + idx} name={'관련 위원회명-' + idx} className="w-[128px]" value={v} onChange={(e) => handleRelatedCommitteeName(k, e.currentTarget.value)} />
                    ))}
                    <Button width="w-[86px]" className="h-[44px]" fontWeight="bold" variant="navy" onClick={() => handleModalOpen('searchCommitteeName', true)}>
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
                            <RowContainer className="flex-col gap-[12px]" key={'위원회담당자명-' + key} noBorder={idx === 2 && true}>
                                <Input name={'위원회담당자명-' + key} value={value} onChange={(e) => handleChangeRepresentatives(key, e.currentTarget.value)} />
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
            [
                {
                    isCol: true,
                    title: {
                        width: 'w-[210px]',
                        title: `활동게시`,
                        className: `font-semibold`,
                    },
                    content: (
                        <>
                            <RowContainer className="items-center gap-[12px]">
                                <Label text="신청승인일" className="whitespace-nowrap" />
                                <Input name="신청승인일" className="w-[201px]" />
                            </RowContainer>
                            <RowContainer className="items-center gap-[12px]">
                                <Label text="승인회의명" className="whitespace-nowrap" />
                                <Input name="승인회의명" className="w-[201px]" />
                            </RowContainer>
                            <RowContainer className="items-center gap-[12px]" noBorder={true}>
                                <Label text="신설제안자" className="whitespace-nowrap" />
                                <Input name="신설제안자" className="w-[201px]" />
                            </RowContainer>
                        </>
                    ),
                },
                {
                    isCol: true,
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
                                <Input name="승인회의명" className="w-[201px]" />
                            </RowContainer>
                            <RowContainer className="items-center gap-[12px]" noBorder={true}>
                                <Label text="폐지사유" className="whitespace-nowrap" />
                                <Input name="폐지사유" className="w-[201px]" />
                            </RowContainer>
                        </>
                    ),
                },
            ],
        ],
        {
            title: { width: 'w-[210px]', title: `위원회활동분야(한글)`, className: `font-semibold` },
            content: <Textarea name="위원회활동분야(한글)" className="h-[100px]" />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회활동분야(영문)`, className: `font-semibold` },
            content: <Textarea name="위원회활동분야(영문)" className="h-[100px]" />,
        },
    ];

    return (
        <>
            <div>
                <SectionTitle
                    className={cn(styles.title)}
                    button={
                        <Button width="w-[120px]" className="h-[44px]" variant="navy" onClick={handleRegisterNew} fontWeight="bold">
                            입력
                        </Button>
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
        </>
    );
};
const TcTable = () => {
    const TITLE = `아래는 기술위원회(TC)에만 해당`;
    const styles = { title: `text-[17px] font-medium`, buttonCtn: `flex justify-end mt-[34px]` };

    function handleRegisterNew() {
        if (window.confirm('입력하시겠습니까?')) {
            //TODO: 작성 내용 저장 이벤트 추가
        }
    }

    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `관위원회 소개`, className: `font-semibold` },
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
    ];
    return (
        <div>
            <SectionTitle className={cn(styles.title)}>{TITLE}</SectionTitle>
            <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" />
            <div className={cn(styles.buttonCtn)}>
                <Button width="w-[120px]" className="h-[44px]" variant="navy" onClick={handleRegisterNew}>
                    입력
                </Button>
            </div>
        </div>
    );
};

export default function TableSection() {
    const styles = { ctn: `flex flex-col gap-2.5 grow bg-white p-5 rounded-[10px] border border-solid border-[#f4f5f6] shadow-lg` };
    const TITLE = `위원회 관리(신규입력)`;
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
