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

const NormalTable = () => {
    const [level, setLevel] = useState(`위원회`);
    const TITLE = `일반사항`;
    const styles = { title: `text-[17px] font-medium` };
    const DROPDOWN_ITEMS = [`위원회`, `기술위원회`];
    function handleDropdownLabel(label: string, value: string) {
        return value === `` ? label : value;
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
                    <Input name="관련 위원회명-1" className="w-[128px]" />
                    <Input name="관련 위원회명-2" className="w-[128px]" />
                    <Input name="관련 위원회명-3" className="w-[128px]" />
                    <Input name="관련 위원회명-4" className="w-[128px]" />
                    <Input name="관련 위원회명-5" className="w-[128px]" />
                    <Button width="w-[86px]" className="h-[44px]" variant="navy">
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
                        <RowContainer className="flex-col gap-[12px]">
                            <Input name="위원회담당자명-1" />
                            <Button width="w-[86px]" className="h-[44px]" variant="navy">
                                검색
                            </Button>
                        </RowContainer>
                        <RowContainer className="flex-col gap-[12px]">
                            <Input name="위원회담당자명-2" />
                            <Button width="w-[86px]" className="h-[44px]" variant="navy">
                                검색
                            </Button>
                        </RowContainer>
                        <RowContainer className="flex-col gap-[12px]" noBorder={true}>
                            <Input name="위원회담당자명-3" />
                            <Button width="w-[86px]" className="h-[44px]" variant="navy">
                                검색
                            </Button>
                        </RowContainer>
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
        <div>
            <SectionTitle
                className={cn(styles.title)}
                button={
                    <Button width="w-[120px]" className="h-[44px]" variant="navy">
                        입력
                    </Button>
                }
            >
                {TITLE}
            </SectionTitle>
            <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" />
        </div>
    );
};
const TcTable = () => {
    const TITLE = `아래는 기술위원회(TC)에만 해당`;
    const styles = { title: `text-[17px] font-medium`, buttonCtn: `flex justify-end mt-[34px]` };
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
                <Button width="w-[120px]" className="h-[44px]" variant="navy">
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
        <div className={cn(styles.ctn)}>
            <SectionTitle isBorder={false}>{TITLE}</SectionTitle>
            <NormalTable />
            <TcTable />
        </div>
    );
}
