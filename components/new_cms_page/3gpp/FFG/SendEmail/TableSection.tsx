import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const baseData = {
    id: '00',
    title: '메일 제목',
    sendDate: 'YYYY.MM.DD HH:MM:SS',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseData,
    id: '0' + i,
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'subject', label: '메일 제목', width: 'w-full' },
    { key: 'recipient', label: '수신인', width: 'w-[300px]' },
    { key: 'result', label: '결과', width: 'w-[140px]' },
    { key: 'sendAt', label: '발송일', width: 'w-[220px]' },
];

interface Props {
    totalCount: number;
    listData?: any[];
}

const TableSection = ({ totalCount, listData }: Props) => {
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
                    {listData?.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            // redirectUrl={`${THREE_GPP.FFG.SEND_EMAIL}/${data.id}`}
                            isUnClickable
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
