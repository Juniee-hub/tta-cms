import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { TDC } from '@/constants/routes';

const baseMockData = {
    id: '0',
    title: '카테고리명',
    usageCount: 'N',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
}));

interface Props {
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[50px]' },
        { key: 'id', label: 'No', width: 'w-[120px]' },
        { key: 'title', label: '카테고리명', width: 'flex-[1_0_0]' },
        { key: 'usageCount', label: '빈도수', width: 'flex-[1_0_0]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = mockData.map((data) => data.id);
    const [items, setItems] = useState(mockData);

    const handleSelectAll = () => {
        const allRowIdsString = allRowIds.map((id) => id.toString());

        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
        return;
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                    </TableHeaderCell>
                                );
                            }
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {items.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            redirectUrl={`${TDC.SETTINGS.CATEGORY}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
