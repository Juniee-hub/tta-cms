import CheckBox from '@/components/new_cms/common/CheckBox';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { SearchType } from '@/components/new_cms_page/tdc/Settings/TermSubCategory/index';
import { closestCenter, DndContext, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const baseMockData = {
    id: '0',
    title: '분류명',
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
    listData: any;
    changeItems: (items: any[]) => void;
    items: any[];
    searchState: SearchType;
}
const columns = [
    { key: 'checkbox', label: '', width: 'w-[50px]' },
    { key: 'idx', label: 'No', width: 'w-[120px]' },
    { key: 'title', label: '분류명', width: 'flex-[1_0_0]' },
    { key: 'useType', label: '사용여부', width: 'flex-[1_0_0]' },
    { key: 'usageCount', label: '빈도수', width: 'flex-[1_0_0]' },
    { key: 'dragId', label: '순서', width: 'w-[120px]' },
];

const TableSection = ({ selectedRows, handleRowSelect, setSelectedRows, listData = mockData, changeItems, items, searchState }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = items.map((data) => data.code);
    const path = usePathname();
    const tableColumns = !searchState?.category ? columns.slice(0, -1) : columns;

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
            changeItems(arrayMove(items, oldIndex, newIndex));
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={items.map((item) => item.id)} strategy={verticalListSortingStrategy}>
                    <table className="w-full table-fixed">
                        <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                            <tr>
                                {tableColumns.map((column) => {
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
                                    columns={tableColumns}
                                    isSelected={selectedRows.includes(data.code.toString())}
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    redirectUrl={`${path}/${data.id}`}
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
