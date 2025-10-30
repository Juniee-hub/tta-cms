'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { TitleLeftTable, DataContent } from '@/components/new_cms/stc/table';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

export default function DetailTableSection() {
    //TODO: 담당위원회를 드롭으로 선택, 선택 시 해당하는 하위에 제안표준 리스트 표출
    const ORG_DROPDOWN_ITEMS = ['전체', 'TC011'];
    const [org, setOrg] = useState(ORG_DROPDOWN_ITEMS[1]);
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const [docNum, setDocNum] = useState(`표준화본부`);
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `의견수렴제목`, className: `font-semibold` },
            content: <Input name="의견수렴제목" />,
        },
        {
            title: { width: 'w-[210px]', title: `담당위원회`, className: `font-semibold` },
            content: <Dropdown label={onChangeDropdownLabel('전체', org)} items={ORG_DROPDOWN_ITEMS} currentValue={org} onChangeValue={(value) => setOrg(value)} className="w-[560px]" />,
        },
        [
            {
                title: { width: 'w-[210px]', title: `의견수렴번호`, className: `font-semibold` },
                content: <DataContent>D202-000</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `내부문서번호`, className: `font-semibold` },
                content: <Input name="내부문서번호" value={docNum} onChange={(e) => setDocNum(e.currentTarget.value)} />,
            },
        ],
        {
            title: { width: 'w-[210px]', title: `의견수렴 시작일/종료일`, className: `font-semibold` },
            content: (
                <div className={cn('flex items-center justify-center gap-[10px]')}>
                    <FormInputCalendar name="표준개정일-시작일" width="w-[265px]" />
                    <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
                    <FormInputCalendar name="표준개정일-종료일" width="w-[265px]" />
                </div>
            ),
            contentClassName: `items-start`,
        },
        [
            {
                title: { width: 'w-[210px]', title: `담당자`, className: `font-semibold` },
                content: <DataContent>홍길동</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `담당자 전화번호`, className: `font-semibold` },
                content: <DataContent>010-0000-0000</DataContent>,
            },
        ],
        {
            title: { width: 'w-[210px]', title: `담당자 전화번호`, className: `font-semibold` },
            content: <DataContent>email@email.com</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `작성자`, className: `font-semibold` },
            content: <DataContent>YYYY-MM-DD</DataContent>,
        },
    ];
    return (
        <div className="w-full border-t-[1px] border-t-[#131416]">
            <TitleLeftTable data={TABLE_DATA} variant="gray" />
        </div>
    );
}
