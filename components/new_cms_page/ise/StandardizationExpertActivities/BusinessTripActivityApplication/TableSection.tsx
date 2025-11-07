'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import type { DemandSurveyActMng } from '../api/additionalActivities';
import { useDownExcelDemandSurveyActMngList } from '../hooks/useAdditionalActivitiesQueries';

interface Props {
    data: DemandSurveyActMng[];
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    isLoading: boolean;
    searchText?: string;
    dmdReshSsnSeq?: string;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[80px]' },
    { key: 'expert', label: '전문가', width: 'flex-[1_0_0]' },
    { key: 'meetingName', label: '회의명', width: 'flex-[1.5_0_0]' },
    { key: 'meetingPeriod', label: '회의 기간', width: 'flex-[1.2_0_0]' },
    { key: 'meetingPlace', label: '회의장소', width: 'flex-[1.2_0_0]' },
    { key: 'state', label: '처리상태', width: 'w-[120px]' },
    { key: 'createdAt', label: '등록일', width: 'w-[140px]' },
];

// 날짜 포맷팅 (ISO 8601 -> YYYY-MM-DD)
const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const TableSection = ({ data, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading, searchText, dmdReshSsnSeq }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const excelDownloadMutation = useDownExcelDemandSurveyActMngList();

    // 전체 선택 체크박스 상태 업데이트
    useEffect(() => {
        if (data.length === 0) {
            setIsAllSelected(false);
            return;
        }
        const allSelected = data.every((item) => selectedRows.includes(item.interStndMetgActPlanSeq.toString()));
        setIsAllSelected(allSelected);
    }, [data, selectedRows]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        const allRowIdsString = data.map((item) => item.interStndMetgActPlanSeq.toString());
        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
    };

    // 엑셀 다운로드
    const handleExcelDownload = async () => {
        try {
            const blob = await excelDownloadMutation.mutateAsync({
                searchText: searchText,
                dmdReshSsnSeq: dmdReshSsnSeq,
                orderColumn: 'REG_DD',
                orderDirection: 'DESC',
            });
            
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `출장신청수요조사활동_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
        }
    };

    // 테이블 표시용 데이터 변환
    const tableData = data.map((item) => ({
        id: item.interStndMetgActPlanSeq.toString(),
        expert: item.nm || '-',
        meetingName: item.metgNm || '-',
        meetingPeriod: `${formatDate(item.metgPerdDd1)} ~\n${formatDate(item.metgPerdDd2)}`,
        meetingPlace: item.metgPlac || '-',
        state: item.stu || '-',
        createdAt: formatDate(item.regDd),
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold" onClick={handleExcelDownload}>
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
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION}/${rowData.id}`}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
