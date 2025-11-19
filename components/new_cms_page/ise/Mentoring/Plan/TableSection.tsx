'use client';

import { useEffect, useMemo, useState } from 'react';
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
    { key: 'no', label: 'No', width: 'w-[60px]' },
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
    const normalized = (stu ?? '').toString().trim();

    switch (normalized) {
        case '01':
        case '1':
        case '001':
        case '미선정':
        case '비선정':
        case '미승인':
        case '비승인':
            return '비선정';
        case '02':
        case '2':
        case '002':
        case '선정':
        case '승인':
            return '선정';
        case '03':
        case '3':
        case '003':
        case '반려':
            return '반려';
        case '':
        case '00':
        case '0':
        case '000':
        case '대기':
        case '신청':
            return '신청';
        default:
            return '신청';
    }
};

// 날짜 포맷 함수
const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR');
};

const createRowKey = (plan: PlanInfo, index: number) => {
    const seq = plan.mtrgPlanSeq ?? index;
    return `${seq}__${index}`;
};

const TableSection = ({ planList, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const { downExcelPlanList } = useIseMentoringManagementApi();
    const allRowKeys = useMemo(() => planList.map((data, index) => createRowKey(data, index)), [planList]);

    useEffect(() => {
        if (planList.length === 0) {
            setIsAllSelected(false);
            return;
        }

        const everySelected = allRowKeys.every((key) => selectedRows.includes(key));
        setIsAllSelected(everySelected);
    }, [allRowKeys, selectedRows]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowKeys);
        setIsAllSelected(true);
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
                        planList.map((data, index) => {
                            const rowKey = createRowKey(data, index);
                            const rowData = {
                                id: rowKey,
                                no: data.mtrgPlanSeq?.toString() ?? '-',
                                category: data.actarea || '-',
                                subCategory: data.mtrgDetArea || '-',
                                targetStandardizationOrg: data.stndOrg || '-',
                                type: data.mtrglv || '-',
                                name: data.mtorNm,
                                mentor: data.mtorNm,
                                state: getStatusLabel(data.stu),
                                applicationDate: formatDate(data.reqDd),
                                planSeq: data.mtrgPlanSeq,
                            };

                            const [typeEmphasize, ...type] = (data.mtrglv || '').split(' ');
                            const redirectUrl = rowData.planSeq ? `${ISE.MENTORING.PLAN}/${rowData.planSeq}` : undefined;

                            return (
                                <TableRowCell
                                    key={rowKey}
                                    data={rowData}
                                    columns={columns}
                                    isSelected={selectedRows.includes(rowKey)}
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    redirectUrl={redirectUrl}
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
