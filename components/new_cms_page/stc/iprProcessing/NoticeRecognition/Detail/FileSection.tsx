'use client';
import { TitleLeftTable } from '@/components/new_cms/stc/table';
import { SingleFileInput } from '@/components/new_cms/stc/input';

interface Props {
    iprNotifyDetail: any
}
export default function FileSection({ iprNotifyDetail }: Props) {
    const TableTop = () => {
        const TABLE_DATA_TOP = [
            {
                title: { width: 'w-[210px]', title: `첨부파일`, className: `font-semibold` },
                content: <SingleFileInput height="h-[44px]" />,
            },
        ];

        return (
            <div className="border-t-[1px] border-t-[#1e2124]">
                <TitleLeftTable data={TABLE_DATA_TOP} variant="blue" />
            </div>
        );
    };

    return <TableTop />;
}
