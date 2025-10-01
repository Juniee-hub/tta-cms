'use client';

import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import ApprovalModalContent from './ApprovalModalContent';
import TableRowCellFor3GPP from '@/components/new_cms/common/table/TableRowCellFor3GPP';

interface Props {
    selectedRows: number[];
    handleRowSelect: (id: number) => void;
    totalCount: number;
    listData: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[50px]' },
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'adminId', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'department', label: '부서', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
    { key: 'applyDate', label: '신청일', width: 'flex-[1_0_0]' },
    // { key: 'historyCheck', label: '이력조회', width: 'flex-[1_0_0]' },
    // { key: 'BusinessRegistrationNumber', label: '사업자 등록번호', width: 'flex-[1_0_0]' },
    { key: 'state', label: '처리상태', width: 'w-[100px]' },
];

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
                    {listData?.map((data) => (
                        <TableRowCellFor3GPP
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.applySeq)}
                            onSelect={(id: string | number) => handleRowSelect(data.applySeq)}
                            columns={columns}
                            onClick={() => handleSelectRowData(data.applySeq)}
                            checkable={data.stateCd === 'M1'}
                        />
                    ))}
                </tbody>
            </table>
            <ModalLayout isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="회원승인 관리" width="w-[750px]">
                {isModalOpen && selectedApplySeq != null && (
                    <ApprovalModalContent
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
