import type { SearchState } from '.';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import Input from '@/components/ui/new-cms/Input';
import ControlDatePicker from '@/components/new_cms/stc/input/ControlDatePicker';

interface Props {
    searchState: SearchState;
    onChange: (key: string, value: any) => void;
}

export default function TableSection({ searchState, onChange }: Props) {
    const table_title_data = [
        {
            title: { width: 'w-[210px]', title: `검색항목`, className: `font-semibold items-start h-[48px] max-h-[48px]`, innerClassName: `items-start justify-start`, minHeight: `min-h-[48px]` },
            content: `검색어`,
            contentClassName: `font-semibold gap-[10px] bg-[#e6e8ea]  min-h-[48px]`,
            rowClassName: `border-0`,
        },
    ];
    const table_data = [
        {
            title: { width: 'w-[210px]', title: `상위위원회 코드`, className: `font-semibold` },
            content: <Input name="상위위원회 코드" className="max-w-[492px]" value={searchState['상위위원회 코드']} onChange={(e) => onChange('상위위원회 코드', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회 코드`, className: `font-semibold` },
            content: <Input name="위원회 코드" className="max-w-[492px]" value={searchState['위원회 코드']} onChange={(e) => onChange('위원회 코드', e.currentTarget.value)} />,
        },

        {
            title: { width: 'w-[210px]', title: `위원회명(한글명)`, className: `font-semibold` },
            content: <Input name="위원회명(한글명)" className="max-w-[492px]" value={searchState['위원회명(한글명)']} onChange={(e) => onChange('위원회명(한글명)', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회명(영문명)`, className: `font-semibold` },
            content: <Input name="위원회명(영문명)" className="max-w-[492px]" value={searchState['위원회명(영문명)']} onChange={(e) => onChange('위원회명(영문명)', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `활동시작일`, className: `font-semibold` },
            content: <ControlDatePicker width="max-w-[492px] w-full" selected={searchState.활동시작일} onSelect={(date) => onChange('활동시작일', date)} />,
        },
        {
            title: { width: 'w-[210px]', title: `활동종료일`, className: `font-semibold` },
            content: <ControlDatePicker width="max-w-[492px] w-full" selected={searchState.활동종료일} onSelect={(date) => onChange('활동종료일', date)} />,
        },
    ];

    return (
        <div>
            <TitleLeftTable variant="darkGray" data={table_title_data} className="border-t-[#052561]" />
            <TitleLeftTable variant="gray" data={table_data} />
        </div>
    );
}
