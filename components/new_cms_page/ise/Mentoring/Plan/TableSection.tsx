'use client';

import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import { PlanInfo, useIseMentoringManagementApi } from '../api/mentoringManagement';

interface Props {
    planList: PlanInfo[];
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    isLoading: boolean;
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

// 상태 코드 매핑
const getStatusLabel = (stu?: string) => {
    switch (stu) {
        case '01': return '대기';
        case '02': return '승인';
        case '03': return '반려';
        case '선정': return '선정';
        default: return stu || '-';
    }
};

// 날짜 포맷 함수
const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR');
};

const TableSection = ({ planList, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const { downExcelPlanList } = useIseMentoringManagementApi();
    const allRowIds = planList.map((data) => data.mtrgPlanSeq.toString());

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

    // 엑셀 다운로드 핸들러
    const handleExcelDownload = async () => {
        try {
            const blob = await downExcelPlanList();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `멘토링_계획_목록_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button 
                        leftIcon={<NewCmsIconExcel />} 
                        width="w-[133px]" 
                        fontWeight="bold"
                        onClick={handleExcelDownload}
                    >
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
                            <td colSpan={columns.length} className="py-8 text-center text-[#6D7882]">
                                데이터를 불러오는 중...
                            </td>
                        </tr>
                    ) : planList.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-8 text-center text-[#6D7882]">
                                조회된 데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        planList.map((data) => {
                            const rowData = {
                                id: data.mtrgPlanSeq.toString(),
                                category: data.actarea || '-',
                                subCategory: data.mtrgDetArea || '-',
                                targetStandardizationOrg: data.stndOrg || '-',
                                type: data.mtrglv || '-',
                                name: data.mtorNm,
                                mentor: data.mtorNm,
                                state: getStatusLabel(data.stu),
                                applicationDate: formatDate(data.reqDd),
                            };

                            const [typeEmphasize, ...type] = (data.mtrglv || '').split(' ');
                            
                            return (
                                <TableRowCell
                                    key={data.mtrgPlanSeq}
                                    data={rowData}
                                    columns={columns}
                                    isSelected={selectedRows.includes(data.mtrgPlanSeq.toString())}
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    redirectUrl={`${ISE.MENTORING.PLAN}/${data.mtrgPlanSeq}`}
                                >
                                    <p>
                                        <span className="text-[#0B50D0]">{typeEmphasize}</span> {type.join(' ')}
                                    </p>
                                </TableRowCell>
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
