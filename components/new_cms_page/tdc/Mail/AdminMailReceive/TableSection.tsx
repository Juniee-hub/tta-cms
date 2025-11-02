'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

interface Props {
    totalCount: number;
}

const baseMockData = {
    id: '1',
    title: '샘플 메일',
    sender: 'admin@example.com',
    date: '2024-01-01 10:00',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `${i + 1}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[80px]' },
    { key: 'title', label: '제목', width: 'flex-[1_0_0]' },
    { key: 'sender', label: '발신자', width: 'flex-[1_0_0]' },
    { key: 'date', label: '수신일시', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount }: Props) => {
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
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;

