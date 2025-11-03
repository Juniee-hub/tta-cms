import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import type { ActResultReport } from '../api/additionalActivities';
import { useDownExcelActResultReportList } from '../hooks/useAdditionalActivitiesQueries';

interface Props {
    data: ActResultReport[];
    totalCount: number;
    isLoading: boolean;
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[80px]' },
    { key: 'expert', label: '전문가', width: 'w-[120px]' },
    { key: 'meetingName', label: '회의명', width: 'flex-[1.5_0_0]' },
    { key: 'meetingPlace', label: '회의장소', width: 'flex-[1_0_0]' },
    { key: 'surveyName', label: '수요조사명', width: 'flex-[1.2_0_0]' },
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

const TableSection = ({ data, totalCount, isLoading }: Props) => {
    const excelDownloadMutation = useDownExcelActResultReportList();

    // 엑셀 다운로드
    const handleExcelDownload = async () => {
        try {
            const blob = await excelDownloadMutation.mutateAsync();
            
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `활동결과보고_${new Date().toISOString().split('T')[0]}.xlsx`;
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
        id: item.stndMetgEntReltRptSeq.toString(),
        expert: item.nm || '-',
        meetingName: item.metgNm || '-',
        meetingPlace: item.metgPlac || '-',
        surveyName: item.dmdReshNm || '-',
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
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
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
                                redirectUrl={`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_REPORT}/${rowData.id}`} 
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
