'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { ISO } from '@/constants/routes';

const baseMockData = {
    id: '00',
    name: '코드그룹명',
    codeDetailName: '코드상세명',
    state: '',
    registerDate: 'YYYY-MM-DD',
};

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
    state: index > 5 ? '미사용' : '사용',
}));

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]' },
        { key: 'id', label: 'No', width: 'w-[100px]' },
        { key: 'name', label: '코드그룹명', width: 'flex-[1_0_0]', className: 'text-[#0B50D0] underline cursor-pointer' },
        { key: 'codeDetailName', label: '코드상세명', width: 'flex-[1_0_0]', className: 'text-[#0B50D0] underline cursor-pointer' },
        { key: 'state', label: '사용여부', width: 'w-[180px]' },
        { key: 'registerDate', label: '등록일', width: 'w-[500px]' },
    ];
    const router = useRouter();

    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = mockData.map((data) => data.id);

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

    const onCellClick = (id?: string | number, key?: string) => {
        if (key === 'name') {
            router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}/${id}`);
        }
        if (key === 'codeDetailName') {
            router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}/${id}`);
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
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
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            onClick={onCellClick}
                            isUnClickable
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
