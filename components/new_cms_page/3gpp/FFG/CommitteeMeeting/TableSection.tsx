import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { usePathname } from 'next/navigation';

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'sessionSeq', label: '회차수', width: 'w-[100px]' },
    { key: 'title', label: '회의안건', width: 'w-full' },
    { key: 'meetingDate', label: '회의기간', width: 'w-[380px]' },
    { key: 'location', label: '회의장소', width: 'w-[260px]' },
    { key: 'state', label: '상태', width: 'w-[100px]' },
    { key: 'createdDate', label: '등록일', width: 'w-[220px]' },
];

interface Props {
    totalCount: number;
    listData: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ totalCount, listData }: Props) => {
    const path = usePathname();

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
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
                    {listData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.stdScheduleId}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
