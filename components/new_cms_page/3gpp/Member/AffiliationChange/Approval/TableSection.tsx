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
    selectedRows: number[];
    handleRowSelect: (id: number) => void;
    totalCount: number;
    listData: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedApplySeq, setSelectedApplySeq] = useState<number | null>(null);

    const handleSelectRowData = (applySeq: number) => {
        setSelectedApplySeq(applySeq);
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
                    {listData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.applySeq)}
                            onSelect={(id: string | number) => handleRowSelect(data.applySeq)}
                            columns={columns}
                            onClick={() => handleSelectRowData(data.applySeq)}
                        />
                    ))}
                </tbody>
            </table>
            <ModalLayout isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="소속기관 변경" width="w-[750px]">
                {isModalOpen && selectedApplySeq != null && (
                    <AffiliationChangeModalContent
                        applySeq={selectedApplySeq}
                        onClose={() => {
                            setIsModalOpen(false);
                            setSelectedApplySeq(null);
                        }}
                    />
                )}
            </ModalLayout>
        </section>
    );
};

export default TableSection;
