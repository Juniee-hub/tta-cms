'use client';

import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';

const baseMockData = {
    id: '00',
    category: '이름',
    subCategory: '소분류명',
    targetStandardizationOrg: '목표 표준화기구',
    type: 'Level1 회의 참가 준비',
    name: '이름',
    mentor: '멘토명',
    state: '신청',
    applicationDate: '신청일자',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `00${i}`,
}));

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'category', label: '대분류', width: 'flex-[1_0_0]' },
    { key: 'subCategory', label: '세부 분야', width: 'flex-[1_0_0]' },
    { key: 'targetStandardizationOrg', label: '목표 표준화기구', width: 'w-[200px]' },
    { key: 'custom', label: '구분', width: 'w-[200px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'mentor', label: '멘토', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
    { key: 'applicationDate', label: '신청일자', width: 'flex-[1_0_0]' },
];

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
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold">
                        엑셀 저장
                    </Button>
                </div>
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
                    {mockData.map((data) => {
                        const [typeEmphasize, ...type] = data.type.split(' ');
                        return (
                            <TableRowCell
                                key={data.id}
                                data={data}
                                columns={columns}
                                isSelected={selectedRows.includes(data.id.toString())}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                redirectUrl={`${ISE.MENTORING.PLAN}/${data.id}`}
                            >
                                <p>
                                    <span className="text-[#0B50D0]">{typeEmphasize}</span> {type.join(' ')}
                                </p>
                            </TableRowCell>
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
