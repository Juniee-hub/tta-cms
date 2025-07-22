'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';

const columns = [
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'op', label: 'OP', width: 'flex-[1_0_0]' },
    { key: 'imCount', label: '소속 IM 수', width: 'flex-[1_0_0]' },
    { key: 'delete', label: '삭제', width: 'w-[106px]' },
];

interface Props {
    tableData: {
        id: number;
        op: string;
        imCount: number;
    }[];
    actions: {
        delete: (id: number) => void;
        InputChange: (id: number, key: string, value: string) => void;
    };
}

const TableSection = ({ tableData, actions }: Props) => {
    const inputKeys = ['op', 'imCount'];

    return (
        <section className="flex gap-16">
            <section>
                <table className="w-[1080px] table-fixed">
                    <thead className="h-12 border-t border-[#052561]">
                        <tr>
                            {columns.map((column) => (
                                <TableHeaderCell key={column.key} width={column.width} className="bg-[#F4F5F6] text-[#131416]">
                                    {column.label}
                                </TableHeaderCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((data) => {
                            return (
                                <tr key={data.id}>
                                    {columns.map((column) => {
                                        if (inputKeys.includes(column.key)) {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    <Input name={column.key} value={data[column.key]} onChange={(e) => actions.InputChange(data.id, column.key, e.target.value)} />
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'delete') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    <Button width="w-[66px]" fontWeight="bold" variant="red" onClick={() => actions.delete(data.id)}>
                                                        삭제
                                                    </Button>
                                                </TableRowCellDetail>
                                            );
                                        }
                                        return (
                                            <TableRowCellDetail key={column.key} width={column.width}>
                                                {data[column.key]}
                                            </TableRowCellDetail>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>
        </section>
    );
};

export default TableSection;
