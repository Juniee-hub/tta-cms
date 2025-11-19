'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import type { ActStopInfo, GetActStopListParams } from '../api/expertActivities';
import { useDownExcelActStopList } from '../hooks/useExpertActivitiesQueries';

interface Props {
    data: ActStopInfo[];
    isLoading: boolean;
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    downloadParams: Pick<GetActStopListParams, 'nm' | 'unit' | 'orderBy' | 'orderDir'>;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직급', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '처리상태', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'approvalDate', label: '승인일', width: 'flex-[1_0_0]' },
];

const STATUS_DISPLAY_MAP: Record<string, string> = {
    '01': '비선정',
    '02': '선정',
    '03': '신청',
    '신청': '신청',
    '선정': '선정',
    '비선정': '비선정',
    '미승인': '비선정',
    '승인': '선정',
    '반려': '신청',
};

const mapStatusToDisplay = (status?: string) => {
    if (!status) {
        return '-';
    }
    return STATUS_DISPLAY_MAP[status] ?? status;
};

const TableSection = ({ data, isLoading, totalCount, selectedRows, handleRowSelect, setSelectedRows, downloadParams }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const downExcelMutation = useDownExcelActStopList();

    const allRowIds = data.map((item) => item.expDropReqSeq.toString());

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
            await downExcelMutation.mutateAsync(downloadParams);
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        }
    };

    // API 데이터를 테이블 형식으로 변환
    const tableData = data.map((item) => ({
        id: item.expDropReqSeq.toString(),
        name: item.nm || '-',
        position: item.pstn || '-',
        affiliation: item.unit || '-',
        email: item.eml || '-',
        state: mapStatusToDisplay(item.stu),
        createdAt: item.regDd ? new Date(item.regDd).toLocaleDateString('ko-KR') : '-',
        approvalDate: item.apprDd ? new Date(item.apprDd).toLocaleDateString('ko-KR') : '-',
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
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION}/${item.id}`}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
