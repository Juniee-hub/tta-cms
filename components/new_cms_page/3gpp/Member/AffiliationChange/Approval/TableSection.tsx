'use client';

import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import AffiliationChangeModalContent from './AffiliationChangeModalContent';

export interface TableRowDataType {
    id: string;
    name: string;
    affiliation: string;
    position: string;
    email: string;
    state: string;
}

const mockData: TableRowDataType[] = [
    {
        id: '000',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '대기',
    },
    {
        id: '001',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인완료',
    },
    {
        id: '002',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인반려',
    },
    {
        id: '003',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인완료',
    },
    {
        id: '004',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '대기',
    },
    {
        id: '005',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인완료',
    },
    {
        id: '006',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인반려',
    },
    {
        id: '007',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인완료',
    },
    {
        id: '008',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인반려',
    },
    {
        id: '009',
        name: '이름',
        affiliation: '소속명',
        position: '직위명',
        email: '이메일',
        state: '승인완료',
    },
];
const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'name', label: '위원명', width: 'w-[260px]' },
    { key: 'affiliation', label: '소속', width: 'w-[260px]' },
    { key: 'position', label: '직위', width: 'w-[260px]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'w-[200px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedRowData, setSelectedRowData] = useState<TableRowDataType | null>(null);

    const handleSelectRowData = (data: TableRowDataType) => {
        setSelectedRowData(data);
        setIsModalOpen(true);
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
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                            onClick={() => handleSelectRowData(data)}
                        />
                    ))}
                </tbody>
            </table>
            <ModalLayout isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="소속기관 변경" width="w-[750px]">
                {selectedRowData && <AffiliationChangeModalContent data={selectedRowData} onClose={() => setIsModalOpen(false)} />}
            </ModalLayout>
        </section>
    );
};

export default TableSection;
