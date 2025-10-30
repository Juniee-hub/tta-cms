'use client';

import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';

const baseMockData = {
    id: '00',
    number: '코드번호',
    groupName: '코드 그룹명',
    name: '코드명',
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
    { key: 'number', label: '코드번호', width: 'flex-[1_0_0]' },
    { key: 'groupName', label: '코드 그룹명', width: 'flex-[1_0_0]' },
    { key: 'name', label: '코드명', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'action', label: 'Action', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount, onClickEdit }: Props) => {
    const [mockDatas, setMockDatas] = useState(mockData);

    const onChangeState = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setMockDatas(mockDatas.map((data) => (data.id === id ? { ...data, state: data.state === '사용' ? '미사용' : '사용' } : data)));
    };
    return (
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
    );
};

export default TableSection;
