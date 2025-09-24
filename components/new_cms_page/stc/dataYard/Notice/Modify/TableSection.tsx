'use client';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';
import { InputWithCounter } from '@/components/ui/new-cms/Input';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';

export default function TableSection() {
    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `작성자`, className: `font-semibold` },
            content: <DataContent>홍길동</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `등록일`, className: `font-semibold` },
            content: <DataContent>YYYY-MM-DD</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `제목`, className: `font-semibold`, isRedSub: true },
            content: <InputWithCounter name="제목" maxLength={100} />,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `표출 여부`,
                className: `font-semibold`,
                isRedSub: true,
            },
            content: (
                <>
                    <RadioInput
                        name="표출 여부"
                        options={[
                            { value: '표출', label: '표출' },
                            { value: '미표출', label: '미표출' },
                        ]}
                        defaultValue="표출"
                    />
                </>
            ),
        },
        {
            title: {
                width: 'w-[210px]',
                title: `상단 고정`,
                className: `font-semibold`,
                isRedSub: true,
            },
            content: (
                <>
                    <RadioInput
                        name="상단 고정"
                        options={[
                            { value: '고정', label: '고정' },
                            { value: '미고정', label: '미고정' },
                        ]}
                        defaultValue="미고정"
                    />
                </>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `내용`, className: `font-semibold`, isRedSub: true },
            content: <DextEditor height="h-[358px]" />,
        },

        {
            title: { width: 'w-[210px]', title: `첨부파일`, className: `font-semibold` },
            content: <SingleFileInput height="h-[44px]" />,
        },
    ];

    return <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" className="border-t-[1px] border-t-[#1e2124]" />;
}
