'use client';

import React from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';

const columns = [
    { key: 'event', label: '한글성명', width: 'w-[20%]', className: 'text-left' },
    { key: 'code', label: '인사코드', width: 'w-[20%]' },
    { key: 'department', label: '부서', width: 'w-[20%]' },
    { key: 'position', label: '직책', width: 'w-[20%]' },
    { key: 'email', label: 'E-mail', width: 'w-[20%]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    onClick?: (val: string) => void;
    onClose?: () => void;
}

export default function MemberModal({ selectedRows, handleRowSelect, totalCount, currentPage, onPageChange, renderCount, onClick, onClose }: Props) {
    //TODO: onClick 이벤트로 상위 페이지에 데이터 입력 이벤트 추가
    const mockData = {
        event: {
            data: '김아름',
            text: '(웹회원)',
            onClick: () => {
                onClick && onClick('김아름');
                onClose && onClose();
            },
        },
        code: '000000',
        department: '기술전략',
        position: '과장',
        email: 'email@email.com',
    };

    return (
        <div className=" border-t border-[#1e2124]">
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
                    {Array.from({ length: 10 }, () => ({ ...mockData })).map((data, idx) => (
                        <TableRowCell
                            key={data.code + idx}
                            data={{ ...data, id: idx }}
                            isSelected={selectedRows.includes(data.code)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                        />
                    ))}
                </tbody>
            </table>
            <div className="mt-[34px] flex items-center justify-center self-stretch">
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            </div>
        </div>
    );
}
