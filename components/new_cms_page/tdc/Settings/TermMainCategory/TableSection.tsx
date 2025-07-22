import { useState } from 'react';
import { closestCenter, DndContext, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { TDC } from '@/constants/routes';

const baseMockData = {
    id: '0',
    mainCategory: '대분류',
    subCategory: '소분류',
    useType: 'Y',
    usageCount: 'N',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    order: `${i + 1}`,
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
        { key: 'mainCategory', label: '대분류', width: 'flex-[1_0_0]' },
        { key: 'subCategory', label: '소분류', width: 'flex-[1_0_0]' },
        { key: 'useType', label: '사용여부', width: 'flex-[1_0_0]' },
        { key: 'usageCount', label: '빈도수', width: 'flex-[1_0_0]' },
        { key: 'dragId', label: '순서', width: 'w-[120px]' },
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

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = items.findIndex((item) => item.id === active.id);
            const newIndex = items.findIndex((item) => item.id === over?.id);
            setItems(arrayMove(items, oldIndex, newIndex));
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={items.map((item) => item.id)} strategy={verticalListSortingStrategy}>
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
                                    redirectUrl={`${TDC.SETTINGS.TERM_MAIN_CATEGORY}/${data.id}`}
                                />
                            ))}
                        </tbody>
                    </table>
                </SortableContext>
            </DndContext>
        </section>
    );
};

export default TableSection;
