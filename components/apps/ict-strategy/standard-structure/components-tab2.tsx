import React, { useMemo, useState } from 'react';
import { MantineReactTable, MRT_ColumnDef, MRT_Row } from 'mantine-react-table';
import { data as initData, ManageData } from './makeDataTab2';
import { Box } from '@mantine/core';
import { Button } from '@headlessui/react';

const ComponentsTab2 = () => {
    const [data, setData] = useState(() => initData);
    const handleCheckboxChange = (index: number, checked: boolean) => {
        const newData = [...data];
        newData[index].display = checked; // Assuming `isChecked` is part of the `Person` data type
        setData(newData);
    };

    const columns = useMemo<MRT_ColumnDef<ManageData>[]>(
        () => [
            {
                accessorKey: 'number',
                header: '순서',
                Cell: ({ row }) => row.index + 1,
                size: 50,
            },
            {
                accessorKey: 'field',
                header: '분야',
            },
            {
                accessorKey: 'dataName',
                header: '데이터',
            },
            {
                accessorKey: 'registerDate',
                header: '데이터 등록일',
            },
            {
                accessorKey: 'icon',
                header: '기술아이콘',
            },
            {
                accessorKey: 'color',
                header: '색상',
            },
            {
                accessorKey: 'display',
                header: '표시',
                Cell: ({ row }) => (
                    <label className="inline-flex">
                        <input type="checkbox" className="form-checkbox" checked={row.original.display || false} onChange={(e) => handleCheckboxChange(row.index, e.target.checked)} defaultChecked />
                    </label>
                ),
            },
            {
                id: 'actions',
                header: '관리',
                Cell: () => (
                    <Box className="flex gap-1">
                        <Button className="btn btn-success">분류설정</Button>
                        <Button className="btn btn-secondary">로드맵 전략맵 키워드 연결</Button>
                        <Button className="btn btn-danger">분야삭제</Button>
                    </Box>
                ),
                // Optional: You can disable sorting and filtering for the actions column if needed
                enableSorting: false,
                enableFiltering: false,
            },
        ],
        [data]
    );

    return (
        <div className="pt-5">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">데이터 목록</h2>
                <button className="btn btn-success">데이터 수정</button>
            </div>
            <MantineReactTable
                autoResetPageIndex={false}
                columns={columns}
                data={data}
                enableRowOrdering
                enableColumnActions={false}
                enableColumnFilters={false}
                enablePagination={false}
                enableBottomToolbar={false}
                enableTopToolbar={false}
                mantineRowDragHandleProps={({ table }) => ({
                    onDragEnd: () => {
                        const { draggingRow, hoveredRow } = table.getState();
                        if (hoveredRow && draggingRow) {
                            data.splice((hoveredRow as MRT_Row<ManageData>).index, 0, data.splice(draggingRow.index, 1)[0]);
                            setData([...data]);
                        }
                    },
                })}
                mantineTableBodyRowProps={({ row, table }) => {
                    const { draggingRow, hoveredRow } = table.getState();

                    return {
                        className: `
                        ${hoveredRow?.id === row.id ? 'border-2 border-dashed border-blue-600' : ''}
                        ${draggingRow?.id === row.id ? 'border-2 border-solid border-grey-200' : ''}
                      `,
                    };
                }}
            />
            <div className="my-4">
                <button className="btn btn-success">데이터 수정</button>
            </div>
            <h2 className="text-lg font-semibold">데이터 시각화 형태</h2>
        </div>
    );
};

export default ComponentsTab2;
