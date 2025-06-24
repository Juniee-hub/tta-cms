'use client';

import { useState } from 'react';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DndContext, closestCenter } from '@dnd-kit/core';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

//TODO: 추후 허용된 도메인의 이미지 주소로 변경, 데이터 적용 필요

const baseMockData = {
    id: '00',
    keywordTitle: '키워드명(인풋)',
    isSave: true,
    order: 1,
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: '0' + i,
    isSave: '저장',
    order: i + 1,
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'keywordTitle', label: '키워드명(인풋)', width: 'w-full' },
    { key: 'isSave', label: '저장 여부', width: 'w-[200px]' },
    { key: 'dragId', label: '순서', width: 'w-[200px]' },
];

const TableSection = () => {
    const [items, setItems] = useState(mockData);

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
                                {columns.map((column) => (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        {column.label}
                                    </TableHeaderCell>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((data) => (
                                <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                            ))}
                        </tbody>
                    </table>
                </SortableContext>
            </DndContext>
        </section>
    );
};

export default TableSection;
