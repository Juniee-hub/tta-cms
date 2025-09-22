'use client';

import { useState } from 'react';
import { closestCenter, DndContext, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';

const baseMockData = {
    id: '00',
    standardOrg: '표준화기구명',
    orgName: '기구명',
    createdAt: 'YYYY-MM-DD HH:MM:SS',
    state: '사용',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `00${i}`,
    state: i < 5 ? '미사용' : '사용',
}));

interface Props {
    totalCount: number;
    onClickEdit: () => void;
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'standardOrg', label: '표준화 기구', width: 'flex-[1_0_0]' },
    { key: 'orgName', label: '기구명', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'action', label: 'Action', width: 'flex-[1_0_0]' },
    { key: 'dragId', label: '순서', width: 'w-[150px]' },
];

const TableSection = ({ totalCount, onClickEdit }: Props) => {
    const [mockDatas, setMockDatas] = useState(mockData);

    const onChangeState = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setMockDatas(mockDatas.map((data) => (data.id === id ? { ...data, state: data.state === '사용' ? '미사용' : '사용' } : data)));
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = mockDatas.findIndex((item) => item.id === active.id);
            const newIndex = mockDatas.findIndex((item) => item.id === over?.id);
            setMockDatas(arrayMove(mockDatas, oldIndex, newIndex));
        }
    };

    return (
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={mockDatas.map((item) => item.id)} strategy={verticalListSortingStrategy}>
                <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                    <div className="flex items-end justify-between self-stretch text-[15px]">
                        <h3 className="font-medium text-[#6D7882]">
                            총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                        </h3>
                        <div className="flex gap-3">
                            <Button leftIcon={<ExcelIcon />} width="w-[120px]" fontWeight="bold">
                                엑셀 저장
                            </Button>
                        </div>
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
                            {mockDatas.map((data) => (
                                <TableRowCell key={data.id} data={data} columns={columns} isUnClickable>
                                    <div className="flex items-center justify-center gap-2">
                                        <Button width="w-[66px]" fontWeight="bold" onClick={onClickEdit}>
                                            변경
                                        </Button>
                                        <Button width={`${data.state === '사용' ? 'w-[66px]' : 'w-[80px]'}`} fontWeight="bold" variant="navy" onClick={(e) => onChangeState(data.id, e)}>
                                            {data.state}
                                        </Button>
                                    </div>
                                </TableRowCell>
                            ))}
                        </tbody>
                    </table>
                </section>
            </SortableContext>
        </DndContext>
    );
};

export default TableSection;
