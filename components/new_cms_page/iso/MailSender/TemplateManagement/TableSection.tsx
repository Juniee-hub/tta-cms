'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { ISO } from '@/constants/routes';

const baseMockData = {
    id: '00',
    title: '제목',
    name: '작성자명',
    sentDate: 'YYYY-MM-DD HH:MM:SS',
};

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
}));

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'title', label: '템플릿 제목', width: 'flex-[1_0_0]' },
    { key: 'name', label: '작성자', width: 'w-[300px]' },
    { key: 'sentDate', label: '발신일', width: 'w-[400px]' },
];

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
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
                            redirectUrl={`${ISO.MAIL_SENDER.TEMPLATE_MANAGEMENT}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
