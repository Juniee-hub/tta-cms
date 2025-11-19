'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import type { ExpertsOrganMngInfo } from '../api/expertActivities';

interface Props {
    data: ExpertsOrganMngInfo[];
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    isLoading: boolean;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[80px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직급', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1.5_0_0]' },
    { key: 'state', label: '상태', width: 'flex-[0.8_0_0]' },
    { key: 'category', label: '구분', width: 'flex-[0.8_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'approvalDate', label: '승인일', width: 'flex-[1_0_0]' },
];

// 상태 코드 매핑
const getStatusText = (stu: string) => {
    switch (stu) {
        case '01':
            return '미승인';
        case '02':
            return '승인';
        case '03':
            return '반려';
        default:
            return '-';
    }
};

// 날짜 포맷팅 (ISO 8601 -> YYYY-MM-DD)
const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const TableSection = ({ data, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);

    // 전체 선택 체크박스 상태 업데이트
    useEffect(() => {
        if (data.length === 0) {
            setIsAllSelected(false);
            return;
        }
        const allSelected = data.every((item) => selectedRows.includes(item.expUnitOrgUptReqSeq.toString()));
        setIsAllSelected(allSelected);
    }, [data, selectedRows]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        const allRowIdsString = data.map((item) => item.expUnitOrgUptReqSeq.toString());
        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
    };

    // 테이블 표시용 데이터 변환
    const tableData = data.map((item) => ({
        id: item.expUnitOrgUptReqSeq.toString(),
        name: item.reqNm || '-',
        position: item.uptBefPstn || '-',
        affiliation: item.uptBefOrgNm || '-',
        state: getStatusText(item.stu),
        category: item.expertClass || '-',
        createdAt: formatDate(item.reqDd),
        approvalDate: formatDate(item.apprDd),
    }));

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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-[#6D7882]">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-[#6D7882]">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((rowData) => (
                            <TableRowCell
                                key={rowData.id}
                                data={rowData}
                                columns={columns}
                                isSelected={selectedRows.includes(rowData.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG}/${rowData.id}`}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
