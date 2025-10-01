'use client';

import NewCmsIconCalendar from '@/components/icon/new_cms/icon-calendar';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import { usePathname } from 'next/navigation';

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'state', label: '상태', width: 'w-[80px]' },
    { key: 'workingGroup', label: '워킹그룹', width: 'w-[80px]' },
    { key: 'classification', label: '구분', width: 'w-[140px]' },
    { key: 'title', label: '제목', width: 'w-[160px]' },
    { key: 'date', label: 'Meeting Date', width: 'flex-[1_0_0]' },
    { key: 'place', label: '장소', width: 'w-[200px]' },
    { key: 'isHost', label: 'TTA 주최여부', width: 'w-[140px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[240px]' },
];

interface Props {
    totalCount: number;
    handleCalendarView: () => void;
    listData?: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ totalCount, handleCalendarView, listData }: Props) => {
    const path = usePathname();

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <Button leftIcon={<NewCmsIconCalendar className="text-[#256EF4]" />} width="w-[120px]" fontWeight="bold" onClick={handleCalendarView}>
                    캘린더
                </Button>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {listData?.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.stdScheduleId}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
