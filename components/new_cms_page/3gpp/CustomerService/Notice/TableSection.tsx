import { useState } from 'react';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DndContext, closestCenter } from '@dnd-kit/core';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { THREE_GPP } from '@/constants/routes';

const baseMockData = {
    id: '00',
    title: '제목',
    visible: '노출',
    viewCount: '0,000',
    reservationDate: 'YYYY.MM.DD',
    registerDate: 'YYYY.MM.DD HH:MM:SS',
};

//TODO: 추후 허용된 도메인의 이미지 주소로 변경, 데이터 적용 필요
const mockData = Array.from({ length: 10 }, (_, i) => {
    if (i === 9) {
        return {
            ...baseMockData,
            id: '0' + i,
            visible: '미노출',
        };
    }
    return {
        ...baseMockData,
        id: '0' + i,
    };
});
const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'visible', label: '노출여부', width: 'w-[140px]' },
    { key: 'viewCount', label: '조회수', width: 'w-[140px]' },
    { key: 'reservationDate', label: '등록일(예약)', width: 'w-[200px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[260px]' },
];
interface Props {
    totalCount: number;
    selectedRows?: string[];
    handleRowSelect?: (id: string) => void;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount }: Props) => {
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
                                    <TableHeaderCell key={column.key} width={column.width}>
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
                                    isSelected={selectedRows?.includes(data.id)}
                                    onSelect={(id: string | number) => handleRowSelect?.(id.toString())}
                                    columns={columns}
                                    redirectUrl={`${THREE_GPP.CUSTOMER_SERVICE.NOTICE}/${data.id}`}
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
