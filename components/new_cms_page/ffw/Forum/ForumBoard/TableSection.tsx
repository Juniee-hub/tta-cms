import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DndContext, closestCenter } from '@dnd-kit/core';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { FFW } from '@/constants/routes';

const columns = [
    { key: 'dragId', label: '정렬순서', width: 'w-[200px]', imageIcon: '/assets/newIcon/arrowSort.svg', drag: true },
    { key: 'field', label: '분야', width: 'flex-[1_0_0]' },
    { key: 'title', label: '포럼명', width: 'flex-[1_0_0]' },
    { key: 'representativeRole', label: '대표역할', width: 'flex-[1_0_0]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    items: any[];
    changeItems: (items: any[]) => void;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, items, changeItems }: Props) => {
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
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={items.map((item) => item.id)} strategy={verticalListSortingStrategy}>
                    <table className="w-full table-fixed">
                        <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                            <tr>
                                {columns.map((column) => (
                                    <TableHeaderCell key={column.key} width={column.width} imageIcon={column.imageIcon}>
                                        {column.label}
                                    </TableHeaderCell>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((data) => (
                                <TableRowCell
                                    key={data.id}
                                    data={data}
                                    isSelected={selectedRows.includes(data.id)}
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    columns={columns}
                                    redirectUrl={`${FFW.FORUM.BOARD}/${data.id}`}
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
