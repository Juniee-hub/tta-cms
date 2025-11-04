'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import { MandatoryPerformanceInfo } from '../api/expertActivities';
import { SearchType } from './index';
import { useDownExcelMandatoryPerformanceList } from '../hooks/useExpertActivitiesQueries';

interface Props {
    data: MandatoryPerformanceInfo[];
    isLoading: boolean;
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    searchState: SearchType;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'activityPeriod', label: '활동기간', width: 'flex-[1_0_0]' },
    { key: 'standardizationOrganization', label: '표준화 기구', width: 'w-[180px]' },
    { key: 'detailType', label: '세부그룹', width: 'w-[180px]' },
    { key: 'name', label: '이름', width: 'w-[180px]' },
    { key: 'position', label: '의장단 직위', width: 'w-[180px]' },
    { key: 'state', label: '상태', width: 'w-[180px]' },
    { key: 'createdAt', label: '등록일', width: 'w-[180px]' },
];

const TableSection = ({ data, isLoading, totalCount, selectedRows, handleRowSelect, setSelectedRows, searchState }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const downExcelMutation = useDownExcelMandatoryPerformanceList();

    const allRowIds = data.map((item) => item.seq.toString());

    useEffect(() => {
        setIsAllSelected(allRowIds.length > 0 && allRowIds.every((id) => selectedRows.includes(id)));
    }, [selectedRows, allRowIds]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIds);
        setIsAllSelected(true);
    };

    const handleExcelDownload = async () => {
        try {
            await downExcelMutation.mutateAsync({
                stndOrgFileter: searchState.stndOrgFileter,
                metgNm: searchState.metgNm,
                nm: searchState.nm,
                orderBy: searchState.orderBy,
                orderDir: searchState.orderDir,
            });
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        }
    };

    // 상태 코드를 한글로 변환
    const getStatusText = (stu?: string) => {
        if (!stu) return '-';
        const statusMap: { [key: string]: string } = {
            '01': '대기',
            '02': '승인',
            '03': '반려',
        };
        return statusMap[stu] || stu;
    };

    // API 데이터를 테이블 형식으로 변환
    const tableData = data.map((item) => ({
        id: item.seq.toString(),
        activityPeriod: item.actPerdDd1 && item.actPerdDd2 
            ? `${new Date(item.actPerdDd1).toLocaleDateString('ko-KR')} ~ ${new Date(item.actPerdDd2).toLocaleDateString('ko-KR')}`
            : '-',
        standardizationOrganization: item.stndOrgNm || '-',
        detailType: item.metgNm || '-',
        name: '-', // API에 이름 필드가 없음
        position: item.pstn || '-',
        state: getStatusText(item.stu),
        createdAt: item.regDd ? new Date(item.regDd).toLocaleDateString('ko-KR') : '-',
    }));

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
                        disabled={downExcelMutation.isPending}
                    >
                        {downExcelMutation.isPending ? '다운로드 중...' : '엑셀 저장'}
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
                            <td colSpan={columns.length} className="h-[300px] text-center">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-[300px] text-center">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((item) => (
                            <TableRowCell
                                key={item.id}
                                data={item}
                                columns={columns}
                                isSelected={selectedRows.includes(item.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PERFORMANCE_RECORDS}/${item.id}`}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
